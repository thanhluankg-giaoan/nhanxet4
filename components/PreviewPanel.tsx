
import React from 'react';
import { Student, ValidationResult, PerformanceLevel } from '../types';
import { StudentRow } from './StudentRow';
import { InfoIcon, WarningIcon, CheckCircleIcon } from './Icons';
import { mapScoreToLevel, mapSymbolToLevel } from '../services/remarkService';

interface PreviewPanelProps {
  students: Student[];
  validationResult: ValidationResult | null;
  generatedRemarks: Map<string, string>;
  onRemarkChange: (studentId: string, newRemark: string) => void;
  remarkTemplates: Record<string, Record<PerformanceLevel, string[]>>;
  selectedSubject: string;
}

export const PreviewPanel: React.FC<PreviewPanelProps> = ({
  students,
  validationResult,
  generatedRemarks,
  onRemarkChange,
  remarkTemplates,
  selectedSubject,
}) => {
  if (!validationResult) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md text-center">
        <InfoIcon className="w-12 h-12 mx-auto text-gray-400" />
        <h3 className="mt-2 text-lg font-medium text-gray-900">Chưa có dữ liệu</h3>
        <p className="mt-1 text-sm text-gray-500">Vui lòng tải lên tệp Excel để xem trước danh sách học sinh.</p>
      </div>
    );
  }

  const hasErrors = validationResult.errors.length > 0;

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="p-6 border-b">
        <h2 className="text-xl font-bold text-gray-800">Xem trước & Chỉnh sửa</h2>
        <p className="text-sm text-gray-500 mt-1">
          Đã tìm thấy {students.length} học sinh. Bạn có thể chỉnh sửa nhận xét trực tiếp trước khi xuất file.
        </p>

        {hasErrors && (
          <div className="mt-4 bg-red-50 p-4 rounded-md">
            <div className="flex">
              <div className="flex-shrink-0">
                <WarningIcon className="h-5 w-5 text-red-400" />
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-red-800">
                  Tệp có {validationResult.errors.length} lỗi cần sửa:
                </h3>
                <div className="mt-2 text-sm text-red-700">
                  <ul className="list-disc pl-5 space-y-1">
                    {validationResult.errors.slice(0, 5).map((error, i) => (
                      <li key={i}>{error}</li>
                    ))}
                    {validationResult.errors.length > 5 && <li>... và một số lỗi khác.</li>}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
         {!hasErrors && students.length > 0 && (
            <div className="mt-4 bg-green-50 p-4 rounded-md">
                 <div className="flex items-center">
                     <CheckCircleIcon className="h-5 w-5 text-green-400" />
                     <p className="ml-3 text-sm font-medium text-green-800">Tệp hợp lệ, sẵn sàng để tạo nhận xét.</p>
                 </div>
            </div>
         )}
      </div>

      <div className="overflow-auto max-h-[60vh]">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50 sticky top-0 z-10">
            <tr>
              <th scope="col" className="px-3 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider w-12">STT</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-2/5">Họ và tên</th>
              <th scope="col" className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Điểm</th>
              <th scope="col" className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">KT</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-3/5">Nhận xét</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {students.map((student, index) => {
              let level: PerformanceLevel | null = null;
              if (student.score !== undefined) {
                level = mapScoreToLevel(student.score);
              } else if (student.symbol) {
                level = mapSymbolToLevel(student.symbol);
              }

              const availableTemplates = level ? (remarkTemplates[selectedSubject]?.[level] || []) : [];

              return (
                <StudentRow
                  key={student.student_id}
                  student={student}
                  index={index}
                  remark={generatedRemarks.get(student.student_id) || ''}
                  onRemarkChange={onRemarkChange}
                  availableTemplates={availableTemplates}
                />
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
