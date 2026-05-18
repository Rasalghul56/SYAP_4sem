import React from "react";

type ButtonProps = {
  title: string;
  onClick: () => void;
  disabled?: boolean;
};

export const Button: React.FC<ButtonProps> = ({ title, onClick, disabled }) => {
  return (
    <button onClick={onClick} disabled={disabled}>
      {title}
    </button>
  );
};