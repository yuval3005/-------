import React, { useState } from 'react';

const BudgetSlider = ({ onBudgetChange, initialBudget = 6000, initialFlexibility = 1000 }) => {
  const [budget, setBudget] = useState(initialBudget);
  const [flexibility, setFlexibility] = useState(initialFlexibility);

  const handleBudgetChange = (e) => {
    const newBudget = parseInt(e.target.value);
    setBudget(newBudget);
    onBudgetChange(newBudget, flexibility);
  };

  const handleFlexibilityChange = (e) => {
    const newFlexibility = parseInt(e.target.value);
    setFlexibility(newFlexibility);
    onBudgetChange(budget, newFlexibility);
  };

  const min = budget - flexibility;
  const max = budget + flexibility;

  const formatNumber = (num) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  return (
    <div className="budget-container">
      <div className="budget-slider-group">
        <label><i className="fas fa-coins"></i> תקציב יעד (בש"ח):</label>
        <input 
          type="range" 
          min="2000" 
          max="20000" 
          step="500" 
          value={budget}
          onChange={handleBudgetChange}
        />
      </div>

      <div className="budget-slider-group">
        <label><i className="fas fa-arrows-alt-h"></i> גמישות / טווח חריגה (±):</label>
        <input 
          type="range" 
          min="0" 
          max="5000" 
          step="100" 
          value={flexibility}
          onChange={handleFlexibilityChange}
          className="flex-slider"
        />
      </div>

      <hr className="budget-divider" />

      <p className="budget-display">
        {formatNumber(budget)} ש"ח 
        <br />
        <span className="budget-range">
          טווח חיפוש: {formatNumber(min)} - {formatNumber(max)} ש"ח
        </span>
      </p>
    </div>
  );
};

export default BudgetSlider;
