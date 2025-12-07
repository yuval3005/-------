import React from 'react';

const ChoiceCard = ({ label, icon, isSelected, onClick }) => {
  return (
    <div
      className={`choice-card ${isSelected ? 'selected' : ''}`}
      onClick={onClick}
    >
      {icon && <i className={icon}></i>}
      {label}
    </div>
  );
};

export default ChoiceCard;
