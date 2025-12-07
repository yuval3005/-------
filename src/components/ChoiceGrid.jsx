import React from 'react';

const ChoiceGrid = ({ options, selectedValue, selectedValues, onSelect, mode }) => {
  const isMulti = mode === 'multi';
  const selected = isMulti 
    ? (Array.isArray(selectedValues) ? selectedValues : []) 
    : (selectedValue ? [selectedValue] : []);

  return (
    <div className="selection-grid">
      {options.map((option) => (
        <div
          key={option.value}
          className={`choice-card ${
            selected.includes(option.value) ? 'selected' : ''
          }`}
          onClick={() => onSelect(option.value)}
        >
          {option.icon && <i className={option.icon}></i>}
          {option.label}
        </div>
      ))}
    </div>
  );
};

export default ChoiceGrid;
