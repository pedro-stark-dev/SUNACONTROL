import React, { useState, useEffect } from "react";
import { FaPlus, FaEye, FaEyeSlash, FaCheckCircle, FaExclamationTriangle } from "react-icons/fa";

const CreationCard = ({ 
  title = "Criar Novo", 
  subtitle = "Preencha os dados abaixo",
  fields = [], 
  onSubmit,
  submitText = "Criar",
  submitIcon: SubmitIcon = FaPlus,
  disabled = false,
  loading = false,
  success = false,
  className = "bg-blue-600 hover:bg-blue-700",
  resetAfterSubmit = false,
  showValidation = true
}) => {
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState({});
  const [touched, setTouched] = useState({});

  // Inicializar formData com valores padrão
  useEffect(() => {
    const initialData = {};
    fields.forEach(field => {
      if (field.defaultValue !== undefined) {
        initialData[field.name] = field.defaultValue;
      }
    });
    setFormData(initialData);
  }, [fields]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Aplicar máscara se existir
    let processedValue = value;
    const field = fields.find(f => f.name === name);
    if (field?.mask) {
      processedValue = applyMask(value, field.mask);
    }

    setFormData({ ...formData, [name]: processedValue });
    
    // Limpar erro quando usuário começa a digitar
    if (errors[name]) {
      setErrors({ ...errors, [name]: null });
    }
  };

  const applyMask = (value, mask) => {
    const valueOnly = value.replace(/\D/g, '');
    let result = '';
    let charIndex = 0;
    
    for (let i = 0; i < mask.length; i++) {
      if (mask[i] === '9' && valueOnly[charIndex] !== undefined) {
        result += valueOnly[charIndex];
        charIndex++;
      } else if (valueOnly[charIndex] !== undefined) {
        result += mask[i];
      }
    }
    
    return result;
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched({ ...touched, [name]: true });
    
    // Validação em tempo real
    validateField(name, value);
  };

  const validateField = (name, value) => {
    const field = fields.find(f => f.name === name);
    let error = null;

    if (field?.required && !value.trim()) {
      error = `${field.label} é obrigatório`;
    } else if (field?.type === 'email' && value && !/\S+@\S+\.\S+/.test(value)) {
      error = 'Email inválido';
    } else if (field?.type === 'password' && value && value.length < 6) {
      error = 'Senha deve ter no mínimo 6 caracteres';
    } else if (field?.validate && typeof field.validate === 'function') {
      const customError = field.validate(value, formData);
      if (customError) error = customError;
    }

    setErrors(prev => ({ ...prev, [name]: error }));
    return !error;
  };

  const validateForm = () => {
    const newErrors = {};
    let isValid = true;

    fields.forEach(field => {
      if (field.required && !formData[field.name]?.trim()) {
        newErrors[field.name] = `${field.label} é obrigatório`;
        isValid = false;
      } else if (field.validate && typeof field.validate === 'function') {
        const error = field.validate(formData[field.name], formData);
        if (error) {
          newErrors[field.name] = error;
          isValid = false;
        }
      }
    });

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    onSubmit(formData);
    
    if (resetAfterSubmit) {
      setFormData({});
      setErrors({});
      setTouched({});
    }
  };

  const togglePasswordVisibility = (fieldName) => {
    setShowPassword(prev => ({
      ...prev,
      [fieldName]: !prev[fieldName]
    }));
  };

  const getInputType = (field) => {
    if (field.type === 'password' && showPassword[field.name]) {
      return 'text';
    }
    return field.type;
  };

  const renderInput = (field) => {
    const hasError = errors[field.name] && (touched[field.name] || showValidation);
    const isPassword = field.type === 'password';

    const inputClass = `w-full rounded-lg border px-3 py-2.5 text-sm transition-all duration-200 focus:outline-none focus:ring-2 ${
      hasError 
        ? 'border-red-300 focus:ring-red-500 focus:border-red-500' 
        : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500'
    } ${field.icon ? 'pl-10' : ''} ${isPassword ? 'pr-10' : ''}`;

    return (
      <div className="relative">
        {field.icon && (
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
            <field.icon />
          </div>
        )}
        
        <input
          type={getInputType(field)}
          name={field.name}
          value={formData[field.name] || ''}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder={field.placeholder || `Digite ${field.label.toLowerCase()}`}
          required={field.required}
          disabled={disabled || field.disabled}
          className={inputClass}
          maxLength={field.maxLength}
          minLength={field.minLength}
          pattern={field.pattern}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => togglePasswordVisibility(field.name)}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            {showPassword[field.name] ? <FaEyeSlash /> : <FaEye />}
          </button>
        )}

        {hasError && (
          <p className="text-red-500 text-xs mt-1 flex items-center">
            <FaExclamationTriangle className="mr-1" size={10} />
            {errors[field.name]}
          </p>
        )}
      </div>
    );
  };

  const renderSelect = (field) => {
    const hasError = errors[field.name] && (touched[field.name] || showValidation);

    // Normalizar opções para o formato esperado
    const normalizedOptions = field.options?.map(opt => {
      if (typeof opt === 'string') {
        return { value: opt, label: opt };
      }
      return opt;
    }) || [];

    return (
      <div>
        <select
          name={field.name}
          value={formData[field.name] || ''}
          onChange={handleChange}
          onBlur={handleBlur}
          required={field.required}
          disabled={disabled || field.disabled}
          className={`w-full rounded-lg border px-3 py-2.5 text-sm focus:outline-none focus:ring-2 ${
            hasError 
              ? 'border-red-300 focus:ring-red-500' 
              : 'border-gray-300 focus:ring-blue-500'
          }`}
        >
          <option value="">{field.placeholder || `Selecione ${field.label.toLowerCase()}`}</option>
          {normalizedOptions.map((opt, index) => (
            <option 
              key={`${field.name}-option-${index}`}
              value={opt.value}
              disabled={opt.disabled}
            >
              {opt.label}
            </option>
          ))}
        </select>
        
        {hasError && (
          <p className="text-red-500 text-xs mt-1 flex items-center">
            <FaExclamationTriangle className="mr-1" size={10} />
            {errors[field.name]}
          </p>
        )}
      </div>
    );
  };

  const renderTextarea = (field) => {
    const hasError = errors[field.name] && (touched[field.name] || showValidation);

    return (
      <div>
        <textarea
          name={field.name}
          value={formData[field.name] || ''}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder={field.placeholder || `Digite ${field.label.toLowerCase()}`}
          required={field.required}
          disabled={disabled || field.disabled}
          rows={field.rows || 3}
          className={`w-full rounded-lg border px-3 py-2.5 text-sm focus:outline-none focus:ring-2 ${
            hasError 
              ? 'border-red-300 focus:ring-red-500' 
              : 'border-gray-300 focus:ring-blue-500'
          }`}
        />
        
        {hasError && (
          <p className="text-red-500 text-xs mt-1 flex items-center">
            <FaExclamationTriangle className="mr-1" size={10} />
            {errors[field.name]}
          </p>
        )}
      </div>
    );
  };

  return (
    <div className="bg-white rounded-2xl p-6 md:p-8 shadow-xl border border-gray-200 w-full max-w-lg transition-all duration-300 hover:shadow-2xl">
      {/* Cabeçalho */}
      <div className="flex items-start justify-between mb-6">
        <div className="flex-1">
          <p className="text-gray-500 text-sm font-medium mb-1">{subtitle}</p>
          <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
        </div>
        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center ml-4 flex-shrink-0">
          <FaPlus className="text-blue-600 text-2xl" />
        </div>
      </div>

      {/* Formulário */}
      <form onSubmit={handleSubmit} className="space-y-5">
        {fields.map((field) => (
          <div key={field.name} className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-gray-700">
                {field.label}
                {field.required && <span className="text-red-500 ml-1">*</span>}
              </label>
              {field.hint && (
                <span className="text-xs text-gray-500">{field.hint}</span>
              )}
            </div>

            {field.type === "select" ? renderSelect(field) :
             field.type === "textarea" ? renderTextarea(field) :
             renderInput(field)}

            {field.description && !errors[field.name] && (
              <p className="text-xs text-gray-500 mt-1">{field.description}</p>
            )}
          </div>
        ))}

        {/* Botão de submit */}
        <button
          type="submit"
          disabled={disabled || loading}
          className={`w-full py-3 px-4 rounded-xl font-semibold text-white transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2 ${className}`}
        >
          {loading ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Processando...
            </>
          ) : success ? (
            <>
              <FaCheckCircle className="text-lg" />
              Criado com sucesso!
            </>
          ) : (
            <>
              <SubmitIcon />
              {submitText}
            </>
          )}
        </button>

        {/* Contador de campos obrigatórios */}
        {showValidation && (
          <div className="text-xs text-gray-500 pt-4 border-t border-gray-100">
            <p>
              Campos marcados com <span className="text-red-500">*</span> são obrigatórios
            </p>
            <p className="mt-1">
              {fields.filter(f => f.required).length} campos obrigatórios
            </p>
          </div>
        )}
      </form>
    </div>
  );
};

export default CreationCard;