import React, { useState } from 'react';
import './App.css';
import SelectionPage from './pages/SelectionPage';
import ResultsPage from './pages/ResultsPage';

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
