
import { Student, ValidationResult, ExcelMetadata } from '../types';
import { SUBJECTS, TERMS } from '../constants';

declare const XLSX: any;

// More comprehensive aliases
const COLUMN_ALIASES: { [key: string]: string[] } = {
  student_id: ['student_id', 'mã hs', 'ma hs', 'mã học sinh', 'ma hoc sinh', 'id', 'stt'],
  full_name: ['full_name', 'họ và tên', 'ho va ten', 'họ tên', 'ho ten'],
  last_name: ['last_name', 'họ', 'ho', 'họ và tên đệm', 'ho va ten dem'],
  first_name: ['first_name', 'tên', 'ten'],
  class: ['class', 'lớp', 'lop'],
  score: ['score', 'điểm', 'diem', 'điểm số', 'diem so', 'điểm gk1', 'điểm ck1', 'ktck', 'kt ck', 'kt', 'kt ck1', 'kt ck2'],
  symbol: ['symbol', 'mức', 'muc', 'ký hiệu', 'ky hieu', 'xếp loại', 'xep loai', 'xl', 'xl gk1', 'xl ck1', 'xl gk2', 'xl cn', 'xl ck2'],
  notes: ['notes', 'ghi chú', 'ghi chu', 'nhận xét', 'nhan xet'],
};

const CANONICAL_KEYS = Object.keys(COLUMN_ALIASES);

// Function to find the header row and extract metadata
const findHeaderAndMetadata = (worksheet: any): { headerRow: number; metadata: ExcelMetadata; dataAsArrays: any[][] } => {
  const data: any[][] = XLSX.utils.sheet_to_json(worksheet, { header: 1, defval: '' });
  const metadata: ExcelMetadata = { subject: null, term: null, class: null };
  let headerRow = -1;

  // Scan first 10 rows for metadata and header
  for (let i = 0; i < Math.min(data.length, 10); i++) {
    const row = data[i].map(cell => String(cell).toLowerCase().trim());
    const rowStr = row.join(' ');

    // Extract metadata
    if (!metadata.subject) {
        const foundSubject = SUBJECTS.find(s => rowStr.includes(s.toLowerCase()));
        if(foundSubject) metadata.subject = foundSubject;
    }
    if (!metadata.term) {
        const foundTerm = TERMS.find(t => rowStr.includes(t.toLowerCase()));
        if(foundTerm) metadata.term = foundTerm;
    }
    if (!metadata.class) {
        const classMatch = rowStr.match(/(lớp|lop)\s*:?\s*([^\s]+)/);
        if (classMatch && classMatch[2]) {
            metadata.class = classMatch[2].toUpperCase();
        }
    }

    // Identify header row
    if (headerRow === -1) {
      const headerLikelihood = row.filter(cell =>
        Object.values(COLUMN_ALIASES).flat().includes(cell)
      ).length;
      if (headerLikelihood >= 2) { // e.g., found "STT" and "Họ và tên"
        headerRow = i;
      }
    }
  }

  if (headerRow === -1) {
      throw new Error("Không thể tự động tìm thấy dòng tiêu đề (ví dụ: dòng chứa 'STT', 'Họ và tên'). Vui lòng đảm bảo tệp có định dạng bảng tiêu chuẩn.");
  }
  
  return { headerRow, metadata, dataAsArrays: data };
};

// Function to split full name
const splitFullName = (fullName: string): { lastName: string; firstName: string } => {
    const name = String(fullName).trim();
    if (!name) return { lastName: '', firstName: '' };
    const lastSpaceIndex = name.lastIndexOf(' ');
    if (lastSpaceIndex === -1) {
        return { lastName: '', firstName: name };
    }
    return {
        lastName: name.substring(0, lastSpaceIndex),
        firstName: name.substring(lastSpaceIndex + 1),
    };
};

export const parseAndValidateExcel = (file: File): Promise<ValidationResult> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (event) => {
      try {
        const data = event.target?.result;
        const workbook = XLSX.read(data, { type: 'binary', cellStyles: true });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        
        const { headerRow, metadata } = findHeaderAndMetadata(worksheet);

        const jsonData: any[] = XLSX.utils.sheet_to_json(worksheet, { header: 1, range: headerRow, defval: '' })[0]
            ? XLSX.utils.sheet_to_json(worksheet, { range: headerRow, defval: '' })
            : [];


        const result: ValidationResult = {
          students: [],
          errors: [],
          warnings: [],
          metadata: metadata,
          worksheet: worksheet,
          workbook: workbook,
          headerRow: headerRow,
        };
        
        if (jsonData.length === 0) {
            result.errors.push('Không tìm thấy dữ liệu học sinh bên dưới dòng tiêu đề.');
            resolve(result);
            return;
        }
        
        const rawHeaders = Object.keys(jsonData[0]).map(h => String(h).toLowerCase().trim());
        const headerMap: { [canonical: string]: string | undefined } = {};

        for (const canonicalKey of CANONICAL_KEYS) {
            const aliases = COLUMN_ALIASES[canonicalKey];
            const foundHeader = rawHeaders.find(rawHeader => aliases.includes(rawHeader));
            if (foundHeader) {
                const originalHeader = Object.keys(jsonData[0]).find(h => String(h).toLowerCase().trim() === foundHeader);
                headerMap[canonicalKey] = originalHeader;
            }
        }
        
        // Flexible validation logic
        const hasId = !!headerMap.student_id;
        const hasName = (!!headerMap.last_name && !!headerMap.first_name) || !!headerMap.full_name;
        
        if (!hasId) result.errors.push("Thiếu cột định danh học sinh (ví dụ: 'STT' hoặc 'Mã HS').");
        if (!hasName) result.errors.push("Thiếu cột tên học sinh (ví dụ: 'Họ và tên' hoặc 'Họ' và 'Tên').");

        if (result.errors.length > 0) {
            resolve(result);
            return;
        }

        jsonData.forEach((row, index) => {
          const rowNum = headerRow + index + 2;

          const getVal = (canonicalKey: string): any => {
              const originalHeader = headerMap[canonicalKey];
              return originalHeader ? row[originalHeader] : undefined;
          };

          const student_id = getVal('student_id');
          if (student_id === undefined || student_id === null || String(student_id).trim() === '') {
              // Skip empty rows often found at the end of tables
              return;
          }

          let last_name = getVal('last_name');
          let first_name = getVal('first_name');
          let full_name = '';

          if (headerMap.full_name) {
              full_name = String(getVal('full_name')).trim();
              const split = splitFullName(full_name);
              last_name = split.lastName;
              first_name = split.firstName;
          } else {
              full_name = `${String(last_name || '')} ${String(first_name || '')}`.trim();
          }

          if (!first_name && !last_name) {
            // Also skip rows that have an ID but no name
            return;
          }

          if (!first_name) {
            result.errors.push(`Dòng ${rowNum}: Tên học sinh không hợp lệ.`);
            return;
          }
          
          const student_class = getVal('class') || metadata.class;
          if (!student_class) {
              result.warnings.push(`Dòng ${rowNum}: Không tìm thấy thông tin Lớp cho học sinh ${full_name}. Nhận xét vẫn sẽ được tạo.`);
          }

          let score: number | undefined = undefined;
          let symbolVal: string | undefined = getVal('symbol');
          const scoreVal = getVal('score');
          
          if (scoreVal !== undefined && scoreVal !== null && scoreVal !== '') {
            const parsedScore = parseFloat(String(scoreVal).replace(',', '.'));
            if (!isNaN(parsedScore)) {
                if (parsedScore < 0 || parsedScore > 100) {
                  result.errors.push(`Dòng ${rowNum}: Điểm ${parsedScore} nằm ngoài khoảng cho phép (0-100).`);
                } else if (parsedScore > 10 && parsedScore <= 100) {
                  score = parsedScore / 10;
                  result.warnings.push(`Dòng ${rowNum}: Điểm ${parsedScore} đã được chuẩn hóa về thang 10 thành ${score.toFixed(1)}.`);
                } else {
                  score = parsedScore;
                }
            } else {
                // If scoreVal is not a number, it might be a symbol (e.g., 'T', 'H')
                if (!symbolVal) symbolVal = String(scoreVal);
            }
          }
          
          if (score === undefined && symbolVal !== undefined && !isNaN(parseFloat(String(symbolVal).replace(',', '.')))) {
             const parsedSymbolAsScore = parseFloat(String(symbolVal).replace(',', '.'));
             if (parsedSymbolAsScore >= 0 && parsedSymbolAsScore <=100) {
                score = parsedSymbolAsScore > 10 ? parsedSymbolAsScore / 10 : parsedSymbolAsScore;
             }
          }


          if (score === undefined && (symbolVal === undefined || String(symbolVal).trim() === '')) {
             result.warnings.push(`Dòng ${rowNum}: Không có điểm hoặc ký hiệu cho học sinh ${full_name}. Việc tạo nhận xét có thể bị hạn chế.`);
          }

          const student: Student = {
            student_id: String(student_id).trim(),
            last_name: String(last_name),
            first_name: String(first_name),
            full_name: full_name,
            class: String(student_class || 'N/A'),
            score: score,
            symbol: symbolVal ? String(symbolVal) : undefined,
            notes: getVal('notes') ? String(getVal('notes')) : undefined,
            excelRowNum: headerRow + 1 + index,
          };

          result.students.push(student);
        });

        resolve(result);
      } catch (e) {
        if (e instanceof Error) {
            reject(new Error(`Lỗi xử lý tệp: ${e.message}`));
        } else {
            reject(new Error('Đã xảy ra lỗi không xác định trong quá trình xử lý tệp.'));
        }
      }
    };

    reader.onerror = (error) => {
      reject(new Error('Không thể đọc tệp.'));
    };

    reader.readAsBinaryString(file);
  });
};

export const exportExcelFile = ({
  workbook,
  worksheet,
  headerRow,
  students,
  generatedRemarks,
  originalFileName,
}: {
  workbook: any;
  worksheet: any;
  headerRow: number;
  students: Student[];
  generatedRemarks: Map<string, string>;
  originalFileName: string;
}) => {
  if (!worksheet || !workbook) throw new Error('Dữ liệu trang tính hoặc sổ tính bị thiếu.');

  const range = XLSX.utils.decode_range(worksheet['!ref']);
  let notesColIndex = -1;

  // Read header row data to find columns
  const headerData: any[] = XLSX.utils.sheet_to_json(worksheet, { header: 1, range: { s: { r: headerRow, c: 0 }, e: { r: headerRow, c: range.e.c } } })[0] || [];
  
  headerData.forEach((header, index) => {
    const lowerHeader = String(header).toLowerCase().trim();
    if (COLUMN_ALIASES.notes.includes(lowerHeader)) {
      notesColIndex = index;
    }
  });

  // If no "Nhận xét" column exists, create one at the end
  if (notesColIndex === -1) {
    notesColIndex = headerData.length;
    const newHeaderCellAddress = XLSX.utils.encode_cell({ r: headerRow, c: notesColIndex });
    XLSX.utils.sheet_add_aoa(worksheet, [['Nhận xét được tạo']], { origin: newHeaderCellAddress });
  }

  // Write remarks for each student in their corresponding row using the stored row number
  students.forEach(student => {
    const remark = generatedRemarks.get(student.student_id);
    if (remark) {
      const remarkCellAddress = XLSX.utils.encode_cell({ r: student.excelRowNum, c: notesColIndex });
      // Use sheet_add_aoa to add/update the cell content safely
      XLSX.utils.sheet_add_aoa(worksheet, [[remark]], { origin: remarkCellAddress });
    }
  });
  
  const outputFileName = originalFileName 
    ? `${originalFileName.replace(/\.(xlsx|xls|csv)$/, '')}_nhanxet.xlsx`
    : 'BangDiem_NhanXet.xlsx';

  XLSX.writeFile(workbook, outputFileName);
};
