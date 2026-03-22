import { motion } from 'framer-motion';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseClasses = "relative px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 overflow-hidden group";
  
  const variants = {
    primary: "bg-gradient-to-r from-gold-400 to-gold-600 text-navy-900 shadow-[0_0_20px_rgba(212,168,67,0.2)] hover:shadow-[0_0_30px_rgba(212,168,67,0.4)] hover:-translate-y-0.5",
    secondary: "bg-navy-800 border border-gold-500/30 text-gold-500 hover:bg-gold-500/10 hover:border-gold-500/60 shadow-lg hover:-translate-y-0.5",
    outline: "border border-gray-600 text-gray-300 hover:border-gold-500 hover:text-gold-500 hover:bg-navy-800"
  };

  return (
    <motion.button 
      whileTap={{ scale: 0.98 }}
      className={`${baseClasses} ${variants[variant]} ${className}`}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      {variant === 'primary' && (
        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
      )}
    </motion.button>
  );
};

export default Button;
