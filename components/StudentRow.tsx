
import React from 'react';
import { Student } from '../types';
import { fillTokens } from '../services/remarkService';
import { ChevronDownIcon } from './Icons';

interface StudentRowProps {
  student: Student;
  index: number;
  remark: string;
  onRemarkChange: (studentId: string, newRemark: string) => void;
  availableTemplates: string[];
}

export const StudentRow: React.FC<StudentRowProps> = ({ 
  student, 
  index, 
  remark, 
  onRemarkChange,
  availableTemplates,
}) => {
  const handleTemplateSelect = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedTemplate = event.target.value;
    if (selectedTemplate) {
      const newRemark = fillTokens(selectedTemplate, student);
      onRemarkChange(student.student_id, newRemark);
    }
    // Reset dropdown to allow re-selection
    event.target.value = "";
  };
  
  return (
    <tr className="hover:bg-gray-50">
        <td className="px-3 py-4 whitespace-nowrap text-sm font-medium text-gray-500 text-center align-top">{index + 1}</td>
        <td className="px-6 py-4 whitespace-nowrap align-top">
            <div className="text-sm font-semibold text-gray-900">{student.full_name || 'N/A'}</div>
            <div className="text-sm text-gray-500">Lớp: {student.class || 'N/A'}</div>
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 font-mono text-center align-top">
            {student.score !== undefined ? student.score.toFixed(1) : '--'}
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 text-center align-top">
            <span className="font-mono bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
                {student.symbol || '--'}
            </span>
        </td>
        <td className="px-6 py-4">
            {availableTemplates.length > 0 && (
              <div className="relative mb-2">
                 <select
                   onChange={handleTemplateSelect}
                   value=""
                   className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md appearance-none cursor-pointer"
                   aria-label="Chọn mẫu nhận xét"
                 >
                    <option value="" disabled>Thay đổi bằng mẫu khác...</option>
                    {availableTemplates.map((template, i) => (
                      <option key={i} value={template}>
                        {template.length > 80 ? `${template.substring(0, 80)}...` : template}
                      </option>
                    ))}
                 </select>
                 <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                    <ChevronDownIcon className="w-5 h-5" />
                 </div>
              </div>
            )}
            <textarea
                rows={3}
                className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border border-gray-300 rounded-md bg-gray-50 p-2"
                placeholder="Nhận xét sẽ được tạo ở đây..."
                value={remark}
                onChange={(e) => onRemarkChange(student.student_id, e.target.value)}
            />
        </td>
    </tr>
  );
};
