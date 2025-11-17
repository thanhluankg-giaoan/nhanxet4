import React, { useState, useEffect } from 'react';
import { SUBJECTS } from '../constants';
import { PerformanceLevel } from '../types';
import { XIcon, TrashIcon, PlusIcon } from './Icons';

interface TemplateEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  templates: Record<string, Record<PerformanceLevel, string[]>>;
  onSave: (newTemplates: Record<string, Record<PerformanceLevel, string[]>>) => void;
}

const LEVELS: { key: PerformanceLevel; label: string }[] = [
    { key: 'A', label: 'Xuất sắc (A)' },
    { key: 'B', label: 'Tốt (T)' },
    { key: 'C', label: 'Hoàn thành (H)' },
    { key: 'D', label: 'Cần cố gắng (D)' },
];

export const TemplateEditorModal: React.FC<TemplateEditorModalProps> = ({ isOpen, onClose, templates, onSave }) => {
    const [editableTemplates, setEditableTemplates] = useState(templates);
    const [selectedSubject, setSelectedSubject] = useState(SUBJECTS[0]);
    const [selectedLevel, setSelectedLevel] = useState<PerformanceLevel>('A');
    
    useEffect(() => {
        if (isOpen) {
            setEditableTemplates(JSON.parse(JSON.stringify(templates)));
        }
    }, [isOpen, templates]);

    if (!isOpen) return null;

    const currentTemplateList = editableTemplates[selectedSubject]?.[selectedLevel] || [];

    const handleTemplateChange = (index: number, value: string) => {
        const newList = [...currentTemplateList];
        newList[index] = value;
        updateTemplates(newList);
    };

    const handleAddTemplate = () => {
        const newList = [...currentTemplateList, ""];
        updateTemplates(newList);
    };

    const handleDeleteTemplate = (index: number) => {
        const newList = currentTemplateList.filter((_, i) => i !== index);
        updateTemplates(newList);
    };

    const updateTemplates = (newList: string[]) => {
        setEditableTemplates(prev => ({
            ...prev,
            [selectedSubject]: {
                ...prev[selectedSubject],
                [selectedLevel]: newList,
            }
        }));
    };

    const handleSave = () => {
        onSave(editableTemplates);
    };

    return (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center z-50 transition-opacity" aria-labelledby="modal-title" role="dialog" aria-modal="true">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl transform transition-all">
                <div className="px-6 py-4 border-b flex justify-between items-center">
                    <h2 id="modal-title" className="text-xl font-bold text-gray-800">Tùy chỉnh mẫu nhận xét</h2>
                    <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-200">
                        <XIcon className="w-6 h-6 text-gray-600" />
                    </button>
                </div>
                <div className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                        <div>
                            <label htmlFor="modal-subject-select" className="block text-sm font-medium text-gray-700">Môn học</label>
                            <select
                                id="modal-subject-select"
                                value={selectedSubject}
                                onChange={(e) => setSelectedSubject(e.target.value)}
                                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
                            >
                                {SUBJECTS.map(subject => <option key={subject}>{subject}</option>)}
                            </select>
                        </div>
                         <div>
                            <label htmlFor="modal-level-select" className="block text-sm font-medium text-gray-700">Mức độ</label>
                            <select
                                id="modal-level-select"
                                value={selectedLevel}
                                onChange={(e) => setSelectedLevel(e.target.value as PerformanceLevel)}
                                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
                            >
                                {LEVELS.map(level => <option key={level.key} value={level.key}>{level.label}</option>)}
                            </select>
                        </div>
                    </div>

                    <div className="space-y-4 max-h-80 overflow-y-auto pr-2">
                        {currentTemplateList.map((template, index) => (
                            <div key={index} className="flex items-start space-x-2">
                                <textarea
                                    rows={3}
                                    value={template}
                                    onChange={(e) => handleTemplateChange(index, e.target.value)}
                                    className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md p-2"
                                    placeholder={`Mẫu nhận xét ${index + 1}`}
                                />
                                <button
                                    onClick={() => handleDeleteTemplate(index)}
                                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md"
                                    title="Xóa mẫu này"
                                >
                                    <TrashIcon className="w-5 h-5" />
                                </button>
                            </div>
                        ))}
                    </div>

                    <button
                        onClick={handleAddTemplate}
                        className="mt-4 flex items-center justify-center w-full px-4 py-2 border border-dashed border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                    >
                        <PlusIcon className="w-5 h-5 mr-2" />
                        Thêm mẫu mới
                    </button>
                    <p className="text-xs text-gray-500 mt-2">Ghi chú: Dùng `[score]` để tự động chèn điểm số của học sinh.</p>
                </div>
                <div className="px-6 py-3 bg-gray-50 flex justify-end space-x-3">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-4 py-2 bg-white border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50"
                    >
                        Hủy
                    </button>
                    <button
                        type="button"
                        onClick={handleSave}
                        className="px-4 py-2 bg-indigo-600 border border-transparent rounded-md shadow-sm text-sm font-medium text-white hover:bg-indigo-700"
                    >
                        Lưu thay đổi
                    </button>
                </div>
            </div>
        </div>
    );
};