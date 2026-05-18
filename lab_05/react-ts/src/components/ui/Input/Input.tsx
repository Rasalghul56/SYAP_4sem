import React, { useState } from 'react';
import styles from './Input.module.css';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  isFullWidth?: boolean;
}

const Input: React.FC<InputProps> = ({
  label,
  error,
  isFullWidth = false,
  id,
  value,
  onChange,
  ...restProps
}) => {
  const inputId = id || `input-${label.replace(/\s/g, '')}`;
  
  // Контролируемый компонент
  const [internalValue, setInternalValue] = useState(value || '');
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInternalValue(e.target.value);
    if (onChange) {
      onChange(e);
    }
  };

  let containerClass = styles.container;
  if (isFullWidth) {
    containerClass += ` ${styles.fullWidth}`;
  }

  let inputClass = styles.input;
  if (error) {
    inputClass += ` ${styles.errorInput}`;
  }

  return (
    <div className={containerClass}>
      <label htmlFor={inputId} className={styles.label}>
        {label}
      </label>
      <input
        id={inputId}
        className={inputClass}
        value={value !== undefined ? value : internalValue}
        onChange={handleChange}
        {...restProps}
      />
      {error && <span className={styles.errorMessage}>{error}</span>}
    </div>
  );
};

export default Input;