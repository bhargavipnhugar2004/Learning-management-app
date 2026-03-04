import React from 'react';

const Input = ({ label, type = 'text', placeholder, value, onChange, className = '', icon: Icon, error }) => {
    return (
        <div className={`flex flex-col gap-1.5 ${className}`}>
            {label && <label className="text-sm font-medium text-slate-700 ml-1">{label}</label>}
            <div className="relative group">
                {Icon && (
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-500 transition-colors">
                        <Icon size={20} />
                    </div>
                )}
                <input
                    type={type}
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                    className={`w-full ${Icon ? 'pl-12' : 'pl-4'} pr-4 py-3 rounded-xl border ${error ? 'border-rose-500' : 'border-slate-200'} focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all bg-white text-slate-900 placeholder:text-slate-400`}
                />
            </div>
            {error && <p className="text-xs text-rose-500 ml-1">{error}</p>}
        </div>
    );
};

export default Input;
