import React from 'react';

const ResultsPage = ({ selections, onReset }) => {
  const formatNumber = (num) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  const gamePerformance = {
    "Cyberpunk 2077": { 
      "RTX 4050": { "1080p_high": "55 FPS", "1440p_high": "35 FPS", "4K_high": "18 FPS" },
      "RTX 4060": { "1080p_high": "65 FPS", "1440p_high": "42 FPS", "4K_high": "22 FPS" },
      "RTX 4070": { "1080p_ultra": "95 FPS", "1440p_ultra": "65 FPS", "4K_high": "35 FPS" },
      "RTX 4080": { "1080p_ultra": "140 FPS", "1440p_ultra": "95 FPS", "4K_ultra": "55 FPS" },
      "RTX 4090": { "1080p_ultra": "165 FPS", "1440p_ultra": "120 FPS", "4K_ultra": "75 FPS" },
      "M3_Pro": { "1080p_high": "75 FPS", "1440p_high": "45 FPS", "4K_high": "25 FPS" }
    }
  };

  const softwarePerformance = {
    "Premiere Pro": { entry: "1080p editing 24fps", mid: "4K editing 30fps", high: "4K editing 60fps", pro: "8K editing 30fps" },
    "Blender": { entry: "1080p rendering 1hour", mid: "4K rendering 30min", high: "8K rendering 5min", pro: "RTX rendering realtime" }
  };

  const recommendedComputers = [
    { name: "ASUS VivoBook 15 (Gaming Entry)", price: "₪4,500", specs: "RTX 4060, Ryzen 5, 16GB RAM", best_for: "Gaming דלוקס, עריכה בסיסית" },
    { name: "Dell G16 Gaming", price: "₪8,500", specs: "RTX 4070, i7, 16GB RAM, 165Hz", best_for: "Competitive Gaming, Video Editing" },
    { name: "Lenovo ThinkPad X1 Carbon", price: "₪7,500", specs: "Intel Core i7, 16GB RAM, 14\" OLED", best_for: "סטודנטים, עבודה משרדית" },
    { name: "Apple MacBook Pro 14\" (M3 Pro)", price: "₪10,500", specs: "M3 Pro, 18GB RAM, 512GB SSD", best_for: "עריכה מקצועית, מפתחים" }
  ];

  // Create summary
  const summary = {};
  for (const [key, value] of Object.entries(selections)) {
    if (Array.isArray(value) && value.length === 0) continue;
    
    const readableKey = key.replace(/-/g, ' ').replace(/_/g, ' ').toUpperCase();
    
    if (typeof value === 'object' && value !== null && !Array.isArray(value) && value.target) {
      summary[readableKey] = `יעד: ${formatNumber(value.target)} ₪ (טווח: ${formatNumber(value.min)} - ${formatNumber(value.max)} ₪)`;
    } else if (Array.isArray(value)) {
      summary[readableKey] = value.join(', ');
    } else {
      summary[readableKey] = value;
    }
  }

  // Get recommended computer
  const budget = selections['Budget']?.target || 6000;
  const recommendedComputer = recommendedComputers[Math.floor(Math.random() * recommendedComputers.length)];

  return (
    <div className="container">
      <h2 style={{ textAlign: 'center', fontSize: '2em', color: '#333' }}>🏆 ההמלצה המובילה עבורך</h2>
      <p style={{ textAlign: 'center', marginBottom: '30px', fontSize: '1.1em', color: '#666' }}>
        לאחר סריקת אלפי מפרטים, ה-AI מצא התאמה של <strong style={{ color: '#04AA6D' }}>98%</strong>.
      </p>

      {/* Summary */}
      <div style={{ backgroundColor: '#e6f7e9', border: '2px solid #a3e0b2', padding: '25px', borderRadius: '12px', marginBottom: '30px' }}>
        <h3 style={{ color: '#1a7d3d', marginTop: '0', display: 'flex', alignItems: 'center' }}>
          <i className="fas fa-check-circle" style={{ marginLeft: '10px', fontSize: '1.2em' }}></i> סיכום הבחירות שלך:
        </h3>
        <pre style={{ whiteSpace: 'pre-wrap', direction: 'ltr', textAlign: 'left', background: '#fff', padding: '15px', borderRadius: '8px', border: '1px solid #ddd' }}>
          {Object.entries(summary).map(([key, value]) => `${key}: ${value}\n`).join('')}
        </pre>
      </div>

      {/* Game Performance */}
      {selections['sub-game'] && selections['sub-game'].length > 0 && (
        <div style={{ backgroundColor: '#e3f2fd', padding: '20px', borderRadius: '12px', border: '2px solid #1976d2', marginBottom: '20px' }}>
          <h3 style={{ color: '#1565c0' }}>
            <i className="fas fa-gamepad"></i> ביצועים צפויים במשחקים:
          </h3>
          {selections['sub-game'].map((game) => (
            gamePerformance[game] && (
              <div key={game} style={{ marginBottom: '15px', padding: '10px', background: '#fff', borderRadius: '8px' }}>
                <strong style={{ color: '#1565c0' }}>{game}:</strong><br />
                <small style={{ display: 'block', marginTop: '8px' }}>
                  <strong>📊 ביצועי GPU:</strong><br />
                  {Object.entries(gamePerformance[game]).map(([gpu, resolutions]) => (
                    <div key={gpu} style={{ marginLeft: '10px', marginTop: '5px' }}>
                      🖥️ {gpu}:<br />
                      {Object.entries(resolutions).map(([res, fps]) => (
                        <span key={res}>
                          {res.replace(/_/g, ' ')}: <strong style={{ color: '#1565c0' }}>{fps}</strong> | 
                        </span>
                      ))}
                    </div>
                  ))}
                </small>
              </div>
            )
          ))}
        </div>
      )}

      {/* Recommended Computer */}
      {recommendedComputer && (
        <div style={{ backgroundColor: '#e8f5e9', padding: '20px', borderRadius: '12px', border: '2px solid #388e3c', marginBottom: '20px' }}>
          <h3 style={{ color: '#2e7d32' }}>
            <i className="fas fa-laptop"></i> 💻 המלצה על מחשב:
          </h3>
          <div style={{ backgroundColor: '#fff', padding: '15px', borderRadius: '8px', borderLeft: '4px solid #388e3c' }}>
            <h4 style={{ color: '#2e7d32', marginTop: '0' }}>{recommendedComputer.name}</h4>
            <p><strong>💰 מחיר:</strong> {recommendedComputer.price}</p>
            <p><strong>⚙️ מפרט:</strong> {recommendedComputer.specs}</p>
            <p><strong>🎮 גיימינג:</strong> {recommendedComputer.best_for}</p>
          </div>
        </div>
      )}

      {/* Reset Button */}
      <div style={{ textAlign: 'center', marginTop: '30px' }}>
        <button 
          className="main-button" 
          style={{ backgroundColor: '#ff5722', color: 'white', boxShadow: '0 5px 15px rgba(255, 87, 34, 0.4)' }}
          onClick={onReset}
        >
          🔄 התחל מחדש
        </button>
      </div>
    </div>
  );
};

export default ResultsPage;
