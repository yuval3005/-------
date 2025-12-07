import React, { useState, useEffect } from 'react';
import './App.css';
import SelectionPage from './components/SelectionPage';
import ResultsPage from './components/ResultsPage';

function App() {
  const [currentPage, setCurrentPage] = useState('selection');
  const [selections, setSelections] = useState({});

  const handleShowResults = (finalSelections) => {
    setSelections(finalSelections);
    setCurrentPage('results');
  };

  const handleReset = () => {
    setSelections({});
    setCurrentPage('selection');
  };

  return (
    <div className="app">
      {currentPage === 'selection' ? (
        <SelectionPage onShowResults={handleShowResults} />
      ) : (
        <ResultsPage selections={selections} onReset={handleReset} />
      )}
    </div>
  );
}

export default App;
