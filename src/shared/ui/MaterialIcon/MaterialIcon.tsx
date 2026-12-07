import React from 'react';

interface MaterialIconProps {
  name: string;
  className?: string;
}

export const MaterialIcon: React.FC<MaterialIconProps> = ({ name, className = '' }) => {
  return (
    <span
      className={`material-symbols-outlined ${className}`.trim()}
      data-icon={name}
      aria-hidden="true"
    >
      {name}
    </span>
  );
};
