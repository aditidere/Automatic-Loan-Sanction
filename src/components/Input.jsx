import { forwardRef } from 'react';

const Input = forwardRef(({ label, error, className = '', ...props }, ref) => {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && <label className="text-sm font-medium text-gray-300 ml-1">{label}</label>}
      <div className="relative group">
        <input
          ref={ref}
          className={`w-full bg-navy-800/50 border backdrop-blur-sm rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none transition-all duration-300 text-sm ${
            error 
              ? 'border-red-500/50 focus:border-red-500 focus:shadow-[0_0_15px_rgba(239,68,68,0.2)]' 
              : 'border-navy-700 focus:border-gold-500 focus:shadow-[0_0_15px_rgba(212,168,67,0.15)] hover:border-navy-600'
          }`}
          {...props}
        />
        <div className={`absolute inset-0 rounded-xl pointer-events-none transition-opacity duration-300 opacity-0 group-hover:opacity-100 ${error ? 'hidden' : 'bg-gradient-to-r from-gold-500/20 to-transparent blur-xl -z-10'}`} />
      </div>
      {error && (
        <span className="text-xs text-red-400 mt-1 ml-1 animate-fade-in">{error}</span>
      )}
    </div>
  );
});

Input.displayName = 'Input';
export default Input;
