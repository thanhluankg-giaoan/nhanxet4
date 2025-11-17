
export interface Student {
  student_id: string;
  last_name: string;
  first_name: string;
  full_name: string;
  class: string;
  score?: number;
  symbol?: string;
  notes?: string;
  excelRowNum: number; // The original 0-based row index in the worksheet
}

export interface ExcelMetadata {
    subject: string | null;
    term: string | null;
    class: string | null;
}

export interface ValidationResult {
  students: Student[];
  errors: string[];
  warnings: string[];
  metadata: ExcelMetadata;
  worksheet: any; // SheetJS worksheet object
  workbook: any; // The entire SheetJS workbook object
  headerRow: number;
}

export type PerformanceLevel = 'A' | 'B' | 'C' | 'D';
