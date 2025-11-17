
import React from 'react';
import { CheckCircleIcon, WarningIcon, XIcon } from './Icons';

interface ToastProps {
  message: string;
  type: 'success' | 'error';
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, type, onClose }) => {
  const isSuccess = type === 'success';
  const bgColor = isSuccess ? 'bg-green-50' : 'bg-red-50';
  const iconColor = isSuccess ? 'text-green-400' : 'text-red-400';
  const textColor = isSuccess ? 'text-green-800' : 'text-red-800';
  
  return (
    <div className={`rounded-md ${bgColor} p-4 shadow-lg ring-1 ring-black ring-opacity-5`}>
      <div className="flex">
        <div className="flex-shrink-0">
          {isSuccess ? <CheckCircleIcon className={`h-5 w-5 ${iconColor}`} /> : <WarningIcon className={`h-5 w-5 ${iconColor}`} />}
        </div>
        <div className="ml-3">
          <p className={`text-sm font-medium ${textColor}`}>{message}</p>
        </div>
        <div className="ml-auto pl-3">
          <div className="-mx-1.5 -my-1.5">
            <button
              type="button"
              onClick={onClose}
              className={`inline-flex rounded-md p-1.5 ${isSuccess ? 'bg-green-50 text-green-500 hover:bg-green-100' : 'bg-red-50 text-red-500 hover:bg-red-100'} focus:outline-none focus:ring-2 focus:ring-offset-2 ${isSuccess ? 'focus:ring-offset-green-50 focus:ring-green-600' : 'focus:ring-offset-red-50 focus:ring-red-600'}`}
            >
              <span className="sr-only">Dismiss</span>
              <XIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ToastContainer: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    return (
        <div className="fixed top-5 right-5 z-50 w-full max-w-sm space-y-3">
            {children}
        </div>
    );
};
