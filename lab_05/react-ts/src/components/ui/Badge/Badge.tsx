import React from 'react';
import styles from './Badge.module.css';

interface BadgeProps {
  color?: 'green' | 'red' | 'orange' | 'blue';
  text: string;
}

const Badge: React.FC<BadgeProps> = ({ color = 'blue', text }) => {
  let className = styles.badge;
  className += ` ${styles[color]}`;
  
  return <span className={className}>{text}</span>;
};

export default Badge;