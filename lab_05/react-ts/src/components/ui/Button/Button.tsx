import React from 'react';
import styles from './Button.module.css';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'small' | 'medium' | 'large';
  isLoading?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'medium',
  isLoading = false,
  children,
  disabled,
  ...restProps
}) => {
  // Собираем классы вручную через шаблонную строку
  let className = styles.button;
  className += ` ${styles[variant]}`;
  className += ` ${styles[size]}`;
  if (isLoading) {
    className += ` ${styles.loading}`;
  }

  return (
    <button
      className={className}
      disabled={disabled || isLoading}
      {...restProps}
    >
      {isLoading ? 'Загрузка...' : children}
    </button>
  );
};

export default Button;