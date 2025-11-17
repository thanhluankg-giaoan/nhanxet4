
import React, { useState, useCallback, useEffect } from 'react';
import { ControlPanel } from './components/ControlPanel';
import { PreviewPanel } from './components/PreviewPanel';
import { Student, ValidationResult } from './types';
import { parseAndValidateExcel, exportExcelFile } from './services/excelService';
import { generateRemarksForStudents } from './services/remarkService';
import { SUBJECTS, TERMS, DEFAULT_REMARK_TEMPLATES, LOCAL_STORAGE_TEMPLATES_KEY } from './constants';
import { ToastContainer, Toast } from './components/Toast';
import { TemplateEditorModal } from './components/TemplateEditorModal';

export default function App() {
  const [students, setStudents] = useState<Student[]>([]);
  const [validationResult, setValidationResult] = useState<ValidationResult | null>(null);
  const [selectedTerm, setSelectedTerm] = useState<string>(TERMS[0]);
  const [selectedSubject, setSelectedSubject] = useState<string>(SUBJECTS[0]);
  const [generatedRemarks, setGeneratedRemarks] = useState<Map<string, string>>(new Map());
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [toasts, setToasts] = useState<{ id: number; message: string; type: 'success' | 'error' }[]>([]);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isTemplateEditorOpen, setIsTemplateEditorOpen] = useState(false);

  const [remarkTemplates, setRemarkTemplates] = useState(() => {
    try {
        const savedTemplates = localStorage.getItem(LOCAL_STORAGE_TEMPLATES_KEY);
        // A simple check to ensure the saved data structure is not malformed
        if (savedTemplates && savedTemplates.includes('Toán')) {
            return JSON.parse(savedTemplates);
        }
        return DEFAULT_REMARK_TEMPLATES;
    } catch (error) {
        console.error("Failed to load templates from localStorage", error);
        return DEFAULT_REMARK_TEMPLATES;
    }
  });

  useEffect(() => {
    try {
        localStorage.setItem(LOCAL_STORAGE_TEMPLATES_KEY, JSON.stringify(remarkTemplates));
    } catch (error) {
        console.error("Failed to save templates to localStorage", error);
    }
  }, [remarkTemplates]);


  const addToast = useCallback((message: string, type: 'success' | 'error' = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 5000);
  }, []);

  const handleFileChange = async (file: File) => {
    setIsGenerating(false);
    setGeneratedRemarks(new Map());
    setUploadedFile(file);
    try {
      const result = await parseAndValidateExcel(file);
      setStudents(result.students);
      setValidationResult(result);

      // Auto-select dropdowns based on extracted metadata
      if (result.metadata.subject && SUBJECTS.includes(result.metadata.subject)) {
          setSelectedSubject(result.metadata.subject);
      }
      if (result.metadata.term && TERMS.includes(result.metadata.term)) {
          setSelectedTerm(result.metadata.term);
      }

      if (result.errors.length > 0) {
        addToast(`Tệp có ${result.errors.length} lỗi. Vui lòng xem lại.`, 'error');
      } else {
        addToast(`Xử lý thành công ${result.students.length} học sinh.`, 'success');
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
      setStudents([]);
      setValidationResult(null);
      addToast(`Lỗi xử lý tệp: ${errorMessage}`, 'error');
    }
  };

  const handleGenerateRemarks = useCallback(() => {
    if (students.length === 0) {
      addToast('Please upload a valid student file first.', 'error');
      return;
    }
    setIsGenerating(true);
    try {
      const remarks = generateRemarksForStudents(students, selectedSubject, remarkTemplates);
      setGeneratedRemarks(remarks);
      addToast(`Generated remarks for ${remarks.size} students.`, 'success');
    } catch (error) {
       const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
      addToast(`Failed to generate remarks: ${errorMessage}`, 'error');
    } finally {
      setIsGenerating(false);
    }
  }, [students, selectedSubject, addToast, remarkTemplates]);
  

  const handleRemarkChange = (studentId: string, newRemark: string) => {
    setGeneratedRemarks(prev => new Map(prev).set(studentId, newRemark));
  };

  const handleDownload = useCallback(() => {
    if (!validationResult || !uploadedFile || generatedRemarks.size === 0) {
      addToast('Vui lòng tạo nhận xét trước khi tải xuống.', 'error');
      return;
    }
    try {
      exportExcelFile({
        workbook: validationResult.workbook,
        worksheet: validationResult.worksheet,
        headerRow: validationResult.headerRow,
        students: students,
        generatedRemarks: generatedRemarks,
        originalFileName: uploadedFile.name,
      });
      addToast('Tệp đã được xuất thành công!', 'success');
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
      addToast(`Xuất tệp thất bại: ${errorMessage}`, 'error');
    }
  }, [validationResult, students, generatedRemarks, uploadedFile]);

  const handleOpenTemplateEditor = () => setIsTemplateEditorOpen(true);
  const handleCloseTemplateEditor = () => setIsTemplateEditorOpen(false);
  const handleSaveTemplates = (newTemplates: typeof DEFAULT_REMARK_TEMPLATES) => {
      setRemarkTemplates(newTemplates);
      addToast('Đã lưu mẫu nhận xét thành công!', 'success');
      handleCloseTemplateEditor();
  };


  return (
    <>
      <div className="min-h-screen bg-gray-100 font-sans">
        <header className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-bold leading-tight text-gray-900">
              Trình tạo nhận xét học sinh theo Thông tư 27
            </h1>
            <p className="text-gray-600 mt-1">Tự động, thông minh, và tùy chỉnh linh hoạt</p>
          </div>
        </header>
        <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
              <ControlPanel
                onFileChange={handleFileChange}
                selectedTerm={selectedTerm}
                onTermChange={setSelectedTerm}
                selectedSubject={selectedSubject}
                onSubjectChange={setSelectedSubject}
                onGenerateRemarks={handleGenerateRemarks}
                onDownload={handleDownload}
                onOpenTemplateEditor={handleOpenTemplateEditor}
                isGenerating={isGenerating}
                hasStudents={students.length > 0}
                hasGeneratedRemarks={generatedRemarks.size > 0}
              />
            </div>
            <div className="lg:col-span-2">
              <PreviewPanel
                students={students}
                validationResult={validationResult}
                generatedRemarks={generatedRemarks}
                onRemarkChange={handleRemarkChange}
                remarkTemplates={remarkTemplates}
                selectedSubject={selectedSubject}
              />
            </div>
          </div>
        </main>
        <ToastContainer>
          {toasts.map(toast => (
            <Toast key={toast.id} message={toast.message} type={toast.type} onClose={() => setToasts(prev => prev.filter(t => t.id !== toast.id))} />
          ))}
        </ToastContainer>
      </div>
      <TemplateEditorModal
        isOpen={isTemplateEditorOpen}
        onClose={handleCloseTemplateEditor}
        templates={remarkTemplates}
        onSave={handleSaveTemplates}
      />
    </>
  );
}
