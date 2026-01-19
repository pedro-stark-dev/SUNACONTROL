// src/Components/Modal/Modal.jsx
import React, { useEffect } from 'react';
import { FaTimes, FaSave, FaUserPlus, FaUserEdit } from 'react-icons/fa';

const Modal = ({
  isOpen,
  onClose,
  title,
  children,

  onSave,                 // função async passada de fora
  saveText = 'Salvar',
  closeText = 'Cancelar',

  size = 'md',
  showSaveButton = true,
  showCloseButton = true,

  isLoading = false
}) => {
  // Fechar com ESC
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const sizeClasses = {
    sm: 'max-w-md',
    md: 'max-w-2xl',
    lg: 'max-w-4xl',
    xl: 'max-w-6xl',
    full: 'max-w-full mx-4'
  };

  const isNew = title?.toLowerCase().includes('novo');

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className={`w-full ${sizeClasses[size]} bg-white rounded-2xl shadow-2xl`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* HEADER */}
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center">
              {isNew ? (
                <FaUserPlus className="text-white" />
              ) : (
                <FaUserEdit className="text-white" />
              )}
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-900">{title}</h2>
              <p className="text-sm text-gray-500">
                {isNew
                  ? 'Preencha os dados'
                  : 'Edite as informações'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100"
            aria-label="Fechar"
          >
            <FaTimes className="text-gray-500" />
          </button>
        </div>

        {/* BODY */}
        <div className="p-6 max-h-[60vh] overflow-y-auto">
          {children}
        </div>

        {/* FOOTER */}
        <div className="flex justify-end gap-3 p-6 border-t bg-gray-50 rounded-b-2xl">
          {showCloseButton && (
            <button
              onClick={onClose}
              disabled={isLoading}
              className="px-5 py-2.5 border rounded-lg hover:bg-gray-100 disabled:opacity-50"
            >
              {closeText}
            </button>
          )}

          {showSaveButton && onSave && (
            <button
              onClick={onSave}
              disabled={isLoading}
              className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-lg flex items-center disabled:opacity-70"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 mr-2 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Salvando...
                </>
              ) : (
                <>
                  <FaSave className="mr-2" />
                  {saveText}
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Modal;
