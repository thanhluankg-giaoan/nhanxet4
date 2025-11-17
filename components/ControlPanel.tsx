
import React, { useRef } from 'react';
import { SUBJECTS, TERMS } from '../constants';
import { UploadIcon, CogIcon, DownloadIcon, PencilIcon } from './Icons';
import { Spinner } from './Spinner';

interface ControlPanelProps {
  onFileChange: (file: File) => void;
  selectedTerm: string;
  onTermChange: (term: string) => void;
  selectedSubject: string;
  onSubjectChange: (subject: string) => void;
  onGenerateRemarks: () => void;
  onDownload: () => void;
  onOpenTemplateEditor: () => void;
  isGenerating: boolean;
  hasStudents: boolean;
  hasGeneratedRemarks: boolean;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
  onFileChange,
  selectedTerm,
  onTermChange,
  selectedSubject,
  onSubjectChange,
  onGenerateRemarks,
  onDownload,
  onOpenTemplateEditor,
  isGenerating,
  hasStudents,
  hasGeneratedRemarks,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      onFileChange(event.target.files[0]);
    }
    // Reset file input to allow re-uploading the same file
    if (event.target) {
        event.target.value = '';
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md space-y-6 sticky top-6">
      <h2 className="text-xl font-bold text-gray-800 border-b pb-3">Bảng điều khiển</h2>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          1. Tải lên tệp Excel
        </label>
        <input
          type="file"
          ref={fileInputRef}
          className="hidden"
          accept=".xlsx, .xls, .csv"
          onChange={handleFileSelect}
        />
        <button
          onClick={handleButtonClick}
          className="w-full flex items-center justify-center px-4 py-2 border border-dashed border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          <UploadIcon className="w-5 h-5 mr-2 text-gray-400" />
          Chọn tệp (.xlsx, .xls, .csv)
        </button>
         <p className="text-xs text-gray-500 mt-2">Cột bắt buộc: Mã HS, Họ, Tên, Lớp. Chấp nhận tiêu đề tiếng Việt.</p>
      </div>

      <div>
        <label htmlFor="term-select" className="block text-sm font-medium text-gray-700">
          2. Chọn Học kỳ
        </label>
        <select
          id="term-select"
          value={selectedTerm}
          onChange={(e) => onTermChange(e.target.value)}
          className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
        >
          {TERMS.map(term => <option key={term}>{term}</option>)}
        </select>
      </div>

      <div>
        <label htmlFor="subject-select" className="block text-sm font-medium text-gray-700">
          3. Chọn Môn học
        </label>
        <select
          id="subject-select"
          value={selectedSubject}
          onChange={(e) => onSubjectChange(e.target.value)}
          className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
        >
          {SUBJECTS.map(subject => <option key={subject}>{subject}</option>)}
        </select>
      </div>

      <div className="pt-4 border-t space-y-3">
         <button
            onClick={onOpenTemplateEditor}
            className="w-full flex items-center justify-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md shadow-sm text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
              <PencilIcon className="w-5 h-5 mr-2" />
              Tùy chỉnh mẫu nhận xét
        </button>
        <button
          onClick={onGenerateRemarks}
          disabled={isGenerating || !hasStudents}
          className="w-full flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-300 disabled:cursor-not-allowed"
        >
          {isGenerating ? (
            <>
              <Spinner className="h-5 w-5 -ml-1 mr-3 text-white" />
              Đang xử lý...
            </>
          ) : (
            <>
              <CogIcon className="w-5 h-5 mr-2" />
              Tạo nhận xét
            </>
          )}
        </button>
        <button
          onClick={onDownload}
          disabled={!hasGeneratedRemarks}
          className="w-full flex items-center justify-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md shadow-sm text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed"
        >
            <DownloadIcon className="w-5 h-5 mr-2" />
            Tải về Excel
        </button>
        {!hasStudents && <p className="text-xs text-center text-red-500 mt-2">Vui lòng tải lên tệp danh sách học sinh để bắt đầu.</p>}
      </div>
    </div>
  );
};
