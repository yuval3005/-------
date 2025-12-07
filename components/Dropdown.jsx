import React from 'react';

const Dropdown = ({ id, options, onSelect, placeholder = "-- בחר אפשרות --" }) => {
  return (
    <select 
      id={id}
      className="searchable-dropdown"
      onChange={(e) => onSelect(e.target.value)}
    >
      <option value="" disabled defaultValue>{placeholder}</option>
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
};

export default Dropdown;
