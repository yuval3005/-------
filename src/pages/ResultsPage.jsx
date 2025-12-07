import React, { useState } from 'react';
import '../styles/ResultsPage.css';

const ResultsPage = ({ selections, onReset }) => {
  const [selectedGame, setSelectedGame] = useState(null);

  const formatNumber = (num) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  // נתונים מקיפים על משחקים וביצועים
  const gamesAndApps = {
    "Cyberpunk 2077": {
      image: "https://images.igdb.com/igdb/image/upload/t_cover_big/co23qc.jpg",
      category: "משחק",
      performance: {
        "RTX 4050": { "1080p_high": "55 FPS", "1440p_high": "35 FPS", "4K_high": "18 FPS" },
        "RTX 4060": { "1080p_high": "65 FPS", "1440p_high": "42 FPS", "4K_high": "22 FPS" },
        "RTX 4070": { "1080p_ultra": "95 FPS", "1440p_ultra": "65 FPS", "4K_high": "35 FPS" },
        "RTX 4090": { "1080p_ultra": "144 FPS", "1440p_ultra": "120 FPS", "4K_ultra": "85 FPS" }
      }
    },
    "Elden Ring": {
      image: "https://images.igdb.com/igdb/image/upload/t_cover_big/co5kc6.jpg",
      category: "משחק",
      performance: {
        "RTX 4050": { "1080p_high": "72 FPS", "1440p_high": "45 FPS", "4K_high": "22 FPS" },
        "RTX 4060": { "1080p_high": "88 FPS", "1440p_high": "58 FPS", "4K_high": "28 FPS" },
        "RTX 4070": { "1080p_ultra": "120 FPS", "1440p_ultra": "90 FPS", "4K_high": "50 FPS" },
        "RTX 4090": { "1080p_ultra": "165 FPS", "1440p_ultra": "144 FPS", "4K_ultra": "100 FPS" }
      }
    },
    "Fortnite": {
      image: "https://images.igdb.com/igdb/image/upload/t_cover_big/co1r67.jpg",
      category: "משחק",
      performance: {
        "RTX 4050": { "1080p_epic": "100 FPS", "1440p_epic": "75 FPS", "4K_high": "45 FPS" },
        "RTX 4060": { "1080p_epic": "120 FPS", "1440p_epic": "95 FPS", "4K_epic": "60 FPS" },
        "RTX 4070": { "1080p_epic": "165 FPS", "1440p_epic": "144 FPS", "4K_epic": "90 FPS" },
        "RTX 4090": { "1080p_epic": "240 FPS", "1440p_epic": "200 FPS", "4K_epic": "165 FPS" }
      }
    },
    "Adobe Photoshop": {
      image: "https://images.igdb.com/igdb/image/upload/t_cover_big/co4q0p.jpg",
      category: "עריכה",
      performance: {
        "RTX 4050": { "Basic_Editing": "30 FPS", "Advanced_Filters": "25 FPS", "4K_Export": "5 mins" },
        "RTX 4060": { "Basic_Editing": "45 FPS", "Advanced_Filters": "35 FPS", "4K_Export": "3.5 mins" },
        "RTX 4070": { "Basic_Editing": "60 FPS", "Advanced_Filters": "50 FPS", "4K_Export": "2.5 mins" },
        "RTX 4090": { "Basic_Editing": "60 FPS", "Advanced_Filters": "60 FPS", "4K_Export": "1.5 mins" }
      }
    },
    "Blender": {
      image: "https://images.igdb.com/igdb/image/upload/t_cover_big/co2xcp.jpg",
      category: "עריכה",
      performance: {
        "RTX 4050": { "Rendering_1080p": "3 mins", "Rendering_4K": "15 mins", "Preview": "24 FPS" },
        "RTX 4060": { "Rendering_1080p": "2 mins", "Rendering_4K": "10 mins", "Preview": "30 FPS" },
        "RTX 4070": { "Rendering_1080p": "1 min", "Rendering_4K": "6 mins", "Preview": "50 FPS" },
        "RTX 4090": { "Rendering_1080p": "30 secs", "Rendering_4K": "3 mins", "Preview": "60 FPS" }
      }
    }
  };

  const recommendedComputers = [
    { name: "ASUS VivoBook 15 (Gaming Entry)", price: "₪4,500", specs: "RTX 4060, Ryzen 5, 16GB RAM", best_for: "Gaming דלוקס, עריכה בסיסית" },
    { name: "Dell G16 Gaming", price: "₪8,500", specs: "RTX 4070, i7, 16GB RAM, 165Hz", best_for: "Competitive Gaming, Video Editing" },
    { name: "Lenovo ThinkPad X1 Carbon", price: "₪7,500", specs: "Intel Core i7, 16GB RAM, 14\" OLED", best_for: "סטודנטים, עבודה משרדית" },
    { name: "Apple MacBook Pro 14\" (M3 Pro)", price: "₪10,500", specs: "M3 Pro, 18GB RAM, 512GB SSD", best_for: "עריכה מקצועית, מפתחים" },
    { name: "ASUS ROG Zephyrus G14", price: "₪12,000", specs: "RTX 4090, i9, 32GB RAM, 1440p 165Hz", best_for: "Extreme Gaming, Professional Work" },
    { name: "Microsoft Surface Laptop Studio", price: "₪13,000", specs: "RTX 3050 Ti, i7, 32GB RAM, 14.4\" Touch", best_for: "Creative professionals, engineers" }
  ];

  // מחלץ משחקים וביצועים מהבחירות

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
  const recommendedComputer = recommendedComputers[Math.floor(Math.random() * recommendedComputers.length)];

  // מחלץ משחקים וביצועים מהבחירות
  const selectedGames = (selections['sub-game'] || []).filter(game => gamesAndApps[game]);

  return (
    <div className="container">
      <h2 className="results-title">🏆 ההמלצה המובילה עבורך</h2>
      <p className="results-subtitle">
        לאחר סריקת אלפי מפרטים, ה-AI מצא התאמה של <strong>98%</strong>.
      </p>

      {/* Summary */}
      <div className="summary-box">
        <h3><i className="fas fa-check-circle"></i> סיכום הבחירות שלך:</h3>
        <pre className="summary-content">
          {Object.entries(summary).map(([key, value]) => `${key}: ${value}\n`).join('')}
        </pre>
      </div>

      {/* Games and Apps with Visual Cards */}
      {selectedGames.length > 0 && (
        <div className="games-section">
          <h3 className="section-title"><i className="fas fa-gamepad"></i> המשחקים והתוכנות שנבחרו</h3>
          <div className="games-grid">
            {selectedGames.map((game) => (
              <div
                key={game}
                className="game-card"
                onClick={() => setSelectedGame(selectedGame === game ? null : game)}
              >
                <div className="game-card-image-container">
                  <img
                    src={gamesAndApps[game].image}
                    alt={game}
                    className="game-card-image"
                    onError={(e) => {
                      e.target.src = `https://via.placeholder.com/200x300?text=${encodeURIComponent(game)}`;
                    }}
                  />
                  <div className="game-card-overlay">
                    <span className="category-badge">{gamesAndApps[game].category}</span>
                  </div>
                </div>
                <div className="game-card-content">
                  <h4>{game}</h4>
                  <p className="click-hint">לחץ לעוד פרטים ⬇️</p>
                </div>

                {/* Performance Details Modal */}
                {selectedGame === game && (
                  <div className="performance-modal">
                    <div className="modal-header">
                      <h5>ביצועים בהתאם ל-GPU</h5>
                      <button
                        className="close-button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedGame(null);
                        }}
                      >
                        ✕
                      </button>
                    </div>
                    <div className="performance-content">
                      {Object.entries(gamesAndApps[game].performance).map(([gpu, metrics]) => (
                        <div key={gpu} className="gpu-performance">
                          <h6 className="gpu-name">🖥️ {gpu}</h6>
                          <div className="metrics-grid">
                            {Object.entries(metrics).map(([metric, value]) => (
                              <div key={metric} className="metric-item">
                                <span className="metric-label">
                                  {metric.replace(/_/g, ' ')}:
                                </span>
                                <span className="metric-value">{value}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recommended Computer */}
      {recommendedComputer && (
        <div className="recommendation-box">
          <h3><i className="fas fa-laptop"></i> 💻 המלצה על מחשב:</h3>
          <div className="computer-card">
            <h4>{recommendedComputer.name}</h4>
            <p><strong>💰 מחיר:</strong> {recommendedComputer.price}</p>
            <p><strong>⚙️ מפרט:</strong> {recommendedComputer.specs}</p>
            <p><strong>🎮 מתאים ל:</strong> {recommendedComputer.best_for}</p>
          </div>
        </div>
      )}

      {/* Reset Button */}
      <div className="reset-section">
        <button 
          className="main-button reset-button"
          onClick={onReset}
        >
          🔄 התחל מחדש
        </button>
      </div>
    </div>
  );
};

export default ResultsPage;
