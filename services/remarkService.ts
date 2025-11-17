import { Student, PerformanceLevel } from '../types';

export const mapScoreToLevel = (score: number): PerformanceLevel => {
  // Mức độ điểm theo yêu cầu:
  // - Xuất sắc (A): 9.0 - 10.0
  // - Tốt (B): 7.0 - 8.9
  // - Hoàn thành (C): 5.0 - 6.9
  // - Cần cố gắng (D): dưới 5.0
  if (score >= 9.0) {
    return 'A';
  } else if (score >= 7.0) {
    return 'B';
  } else if (score >= 5.0) {
    return 'C';
  } else {
    return 'D';
  }
};

export const mapSymbolToLevel = (symbol: string): PerformanceLevel => {
    const s = String(symbol).toUpperCase().trim();
    // More comprehensive mapping
    if (s === 'A' || s === 'XS' || s === 'XUẤT SẮC' || s === 'GIỎI') return 'A';
    if (s === 'B' || s === 'T' || s === 'TỐT' || s === 'KHÁ') return 'B';
    if (s === 'C' || s === 'H' || s === 'HT' || s === 'Đ' || s === 'ĐẠT' || s === 'HOÀN THÀNH' || s === 'TB') return 'C';
    if (s === 'D' || s === 'Y' || s === 'YẾU' || s === 'K' || s === 'KÉM' || s === 'CHT' || s === 'CHƯA HOÀN THÀNH') return 'D';
    return 'C'; // Default to 'Đạt' if symbol is unrecognized
};

export const fillTokens = (template: string, student: Student): string => {
  let filledTemplate = template;
  if (student.score !== undefined) {
    filledTemplate = filledTemplate.replace(/\[score\]/g, student.score.toFixed(1));
  } else {
    filledTemplate = filledTemplate.replace(/, điểm số \[score\]/g, '');
    filledTemplate = filledTemplate.replace(/điểm số \[score\]/g, 'kết quả học tập');
  }
  return filledTemplate;
};

export const generateRemarksForStudents = (students: Student[], subject: string, templates: Record<string, Record<PerformanceLevel, string[]>>): Map<string, string> => {
  const remarks = new Map<string, string>();
  const studentsByClassAndLevel = new Map<string, Student[]>();

  // 1. Group students by their class and performance level
  students.forEach(student => {
    let level: PerformanceLevel;
    
    if (student.score !== undefined) {
      level = mapScoreToLevel(student.score);
    } else if (student.symbol) {
      level = mapSymbolToLevel(student.symbol);
    } else {
      remarks.set(student.student_id, "Không đủ thông tin (điểm/ký hiệu) để tạo nhận xét.");
      return;
    }
    
    const key = `${student.class}|${level}`;
    if (!studentsByClassAndLevel.has(key)) {
      studentsByClassAndLevel.set(key, []);
    }
    studentsByClassAndLevel.get(key)!.push(student);
  });

  // 2. Generate unique remarks for each group
  studentsByClassAndLevel.forEach((studentGroup, key) => {
    const [_class, levelStr] = key.split('|');
    const level = levelStr as PerformanceLevel;
    
    const templatesForLevel = templates[subject]?.[level] || templates['Toán']?.[level] || [];
    
    if (!templatesForLevel || templatesForLevel.length === 0) {
      studentGroup.forEach(student => {
        remarks.set(student.student_id, "Không có mẫu nhận xét phù hợp.");
      });
      return;
    }
    
    // Templates will now be used in the order they appear in the editor, without shuffling.
    
    // 3. Assign a unique template to each student in the group, cycling if needed
    studentGroup.forEach((student, index) => {
      // Use the modulo operator to cycle through templates if there are more students than templates
      const template = templatesForLevel[index % templatesForLevel.length];
      const finalRemark = fillTokens(template, student);
      remarks.set(student.student_id, finalRemark);
    });
  });

  return remarks;
};