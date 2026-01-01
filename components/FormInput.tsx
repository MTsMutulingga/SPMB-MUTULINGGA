
import React from 'react';

interface FormInputProps {
  label: string;
  name: string;
  value: any;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  placeholder?: string;
  type?: string;
  options?: string[];
  required?: boolean;
  maxLength?: number;
}

export const FormInput: React.FC<FormInputProps> = ({ 
  label, name, value, onChange, onBlur, placeholder, type = 'text', options, required = false, maxLength 
}) => {
  const baseClasses = "mt-1 block w-full rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm transition duration-200 border p-2.5";

  if (type === 'checkbox') {
    return (
      <div className="flex items-center gap-3 p-3 bg-white border border-slate-200 rounded-xl hover:border-indigo-300 transition cursor-pointer">
        <input
          type="checkbox"
          id={name}
          name={name}
          checked={!!value}
          onChange={(e) => {
            const target = { name, value: e.target.checked } as any;
            onChange({ target } as any);
          }}
          className="w-5 h-5 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500"
        />
        <label htmlFor={name} className="text-sm font-medium text-slate-700 cursor-pointer flex-1">
          {label}
        </label>
      </div>
    );
  }

  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-slate-700 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      
      {options ? (
        <select
          name={name}
          value={value}
          onChange={onChange}
          className={baseClasses}
        >
          <option value="">Pilih {label}</option>
          {options.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      ) : type === 'textarea' ? (
        <textarea
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          rows={3}
          className={baseClasses}
          maxLength={maxLength}
        />
      ) : (
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          className={baseClasses}
          maxLength={maxLength}
          onKeyPress={(e) => {
            if (maxLength && (name.toLowerCase().includes('nik') || name.toLowerCase().includes('nisn') || name.toLowerCase().includes('kk') || name === 'no')) {
              if (!/[0-9]/.test(e.key)) {
                e.preventDefault();
              }
            }
          }}
        />
      )}
      {maxLength && value?.toString().length > 0 && (
        <div className="mt-1 text-[10px] text-right text-slate-400">
          {value.toString().length} / {maxLength} karakter
        </div>
      )}
    </div>
  );
};
