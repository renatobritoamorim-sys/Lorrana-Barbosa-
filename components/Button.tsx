import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  href?: string;
  fullWidth?: boolean;
  icon?: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  href, 
  fullWidth = false, 
  icon,
  className = '',
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full transition-all duration-300 font-sans font-bold tracking-wide text-sm uppercase shadow-soft hover:transform hover:-translate-y-0.5 active:translate-y-0";
  
  const variants = {
    primary: "bg-lb-btn text-white hover:bg-[#4a473e]",
    secondary: "bg-lb-light text-lb-text hover:bg-white",
    outline: "border border-lb-btn text-lb-btn hover:bg-lb-btn hover:text-white bg-transparent"
  };

  const widthClass = fullWidth ? "w-full" : "";

  if (href) {
    return (
      <a 
        href={href} 
        target="_blank" 
        rel="noopener noreferrer"
        className={`${baseStyles} ${variants[variant]} ${widthClass} ${className}`}
      >
        {icon && <span className="w-5 h-5">{icon}</span>}
        {children}
      </a>
    );
  }

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${widthClass} ${className}`}
      {...props}
    >
      {icon && <span className="w-5 h-5">{icon}</span>}
      {children}
    </button>
  );
};

export default Button;