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
    <div style={{ padding: '0 10px', background: '#f9f9f9', borderRadius: '10px', padding: '20px', border: '1px solid #eee' }}>
      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', fontWeight: 'bold', color: '#555', marginBottom: '5px' }}>
          <i className="fas fa-coins"></i> תקציב יעד (בש"ח):
        </label>
        <input 
          type="range" 
          min="2000" 
          max="20000" 
          step="500" 
          value={budget}
          onChange={handleBudgetChange}
        />
      </div>

      <div style={{ marginBottom: '10px' }}>
        <label style={{ display: 'block', fontWeight: 'bold', color: '#555', marginBottom: '5px' }}>
          <i className="fas fa-arrows-alt-h"></i> גמישות / טווח חריגה (±):
        </label>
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

      <hr style={{ border: '0', borderTop: '1px dashed #ddd', margin: '15px 0' }} />

      <p style={{ textAlign: 'center', fontWeight: 'bold', fontSize: '1.4em', color: 'var(--primary-color)', margin: '0' }}>
        {formatNumber(budget)} ש"ח 
        <br />
        <span style={{ fontSize: '0.65em', color: '#666', fontWeight: 'normal', display: 'block', marginTop: '5px' }}>
          טווח חיפוש: {formatNumber(min)} - {formatNumber(max)} ש"ח
        </span>
      </p>
    </div>
  );
};

export default BudgetSlider;
