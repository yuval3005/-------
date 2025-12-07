import React, { useState } from 'react';
import BudgetSlider from '../components/BudgetSlider';
import ChoiceGrid from '../components/ChoiceGrid';
import '../styles/SelectionPage.css';

const SelectionPage = ({ onShowResults }) => {
  const [selections, setSelections] = useState({});
  const [budget, setBudget] = useState({ target: 6000, min: 5000, max: 7000 });
  const [expandedStudentLists, setExpandedStudentLists] = useState({
    engineering: false,
    design: false,
    other: false,
    games: false
  });
  const [gameSearchOpen, setGameSearchOpen] = useState(false);
  const [gameSearchQuery, setGameSearchQuery] = useState('');
  const [studentEngSearchOpen, setStudentEngSearchOpen] = useState(false);
  const [studentEngSearchQuery, setStudentEngSearchQuery] = useState('');
  const [studentDesignSearchOpen, setStudentDesignSearchOpen] = useState(false);
  const [studentDesignSearchQuery, setStudentDesignSearchQuery] = useState('');
  const [studentOtherSearchOpen, setStudentOtherSearchOpen] = useState(false);
  const [studentOtherSearchQuery, setStudentOtherSearchQuery] = useState('');

  // Dummy lists
  const gamesPop = ["Baldur's Gate 3", "Cyberpunk 2077", "Elden Ring", "Starfield", "Black Myth: Wukong"];
  const gamesAll = ["Baldur's Gate 3", "Cyberpunk 2077", "Elden Ring", "Starfield", "Black Myth: Wukong", "Red Dead Redemption 2", "The Witcher 3", "Apex Legends", "Dota 2", "League of Legends", "Counter-Strike 2", "Valorant", "Fortnite", "Call of Duty Modern Warfare III", "Minecraft", "GTA V", "Palworld", "Dragon's Dogma 2", "Final Fantasy XVI", "Street Fighter 6", "Tekken 8", "Indiana Jones and the Great Circle", "S.T.A.L.K.E.R. 2", "Helldivers 2", "Like a Dragon: Infinite Wealth", "Persona 5 Royal", "Metaphor: ReFantazio", "Final Fantasy VII Rebirth", "Honkai: Star Rail", "Genshin Impact", "The Legend of Zelda: Tears of the Kingdom", "Super Mario Bros. Wonder", "Diablo IV", "Hogwarts Legacy", "Avatar: Frontiers of Pandora", "Alan Wake 2", "Hades II", "Dave the Diver", "Pizza Tower", "Sea of Stars", "Blasphemous 2", "Hollow Knight: Silksong", "Cocoon", "Goodbye Volcano High", "Blasphemous", "Dredge", "A Space for the Unbound", "Viewfinder", "Tchia", "Immortality", "Armored Core VI", "Robocop: Rogue City", "Like a Dragon: Gaiden", "Like a Dragon: Ishin", "Persona 4 Golden", "Chants of Sennaar", "The Pillars of the Earth", "Kena: Bridge of Spirits", "It Takes Two", "A Way Out", "Unravel", "A Short Hike", "Spiritfarer", "Gris", "Journey", "Flower", "The Last of Us Part I", "The Last of Us Part II", "Ghost of Tsushima", "Ghost of Tsushima Director's Cut", "Spider-Man", "Spider-Man: Miles Morales", "Marvel's Spider-Man", "Sackboy: A Big Adventure", "Astro's Playroom", "Ratchet and Clank: Rift Apart", "Gran Turismo 7", "Demon's Souls", "Mortal Kombat 1", "Injustice 3", "King of Fighters XV", "Guilty Gear Strive", "Granblue Fantasy Versus Rising", "Fantasy Strike", "Melty Blood: Type Lumina", "BlazBlue Central Fiction", "Under Night In-Birth II Sys:Exe", "Persona 4 Arena Ultimax", "Dead or Alive 6", "Virtua Fighter 5 Ultimate Showdown", "Soul Calibur VI", "Tekken 7", "Street Fighter V", "Street Fighter V Champion Edition", "Ultra Street Fighter IV", "Darksiders III", "Bayonetta 3", "Bayonetta 2", "Devil May Cry 5", "Devil May Cry 5: Special Edition", "Dante's Inferno", "God of War", "God of War Ragnarok", "Death's Door", "Hollow Knight", "Cuphead", "Celeste", "Hyper Light Drifter", "Hotline Miami", "Hotline Miami 2: Wrong Number", "Enter the Gungeon", "The Binding of Isaac", "The Binding of Isaac: Rebirth", "Risk of Rain 2", "Hades", "Dead Cells", "Spelunky 2", "Shovel Knight", "Salt and Sanctuary", "Bloodborne", "Dark Souls", "Dark Souls II", "Dark Souls III", "Sekiro: Shadows Die Twice", "The Elder Scrolls V: Skyrim", "The Elder Scrolls Online", "Oblivion", "Morrowind", "Dragon's Dogma: Dark Arisen", "Kingdoms of Amalur: Reckoning", "Outward", "Greedfall", "Baldur's Gate", "Baldur's Gate II", "Baldur's Gate: Enhanced Edition", "Planescape: Torment", "Icewind Dale", "Neverwinter Nights", "Dragon Quest XI", "Final Fantasy XV", "Final Fantasy XIV", "Final Fantasy XIII", "Final Fantasy X", "Final Fantasy VI", "Fire Emblem: Three Houses", "Fire Emblem Engage", "Fire Emblem: Awakening", "Fire Emblem Fates", "Xenoblade Chronicles", "Xenoblade Chronicles 2", "Xenoblade Chronicles 3", "Tales of Arise", "Tales of Vesperia", "Tales of Berseria", "Tales of Zestiria", "Tales of Graces", "Tales of Xillia", "Tales of Symphonia", "Code Vein", "Scarlet Nexus", "Persona 5", "Persona 3 Reload", "SMT: Digital Devil Saga", "Tokyo Xanadu", "Trails of Cold Steel", "Trails of Zero", "Trails in the Sky", "Atelier Ryza", "Atelier Sophie", "Kingdom Hearts III", "Fire Emblem Warriors", "Warriors Orochi 4", "Hyrule Warriors", "Samurai Warriors 5", "Dynasty Warriors 9", "One Piece Pirate Warriors", "Fate/Extella", "Persona 5 Strikers", "Monster Hunter World", "Monster Hunter Rise", "Monster Hunter Wilds", "God Eater 3", "Granblue Fantasy", "Sword Art Online: Fatal Bullet", "Sword Art Online: Hollow Realization", "Tales of Berseria Mobile", "King's Raid", "Arknights", "Azur Lane", "Fate Grand Order", "Girls' Frontline", "Punishing: Gray Raven", "Alchemy Stars", "Guardian Tales", "Epic Seven", "Summoners War", "Puzzle and Dragons", "Crash Bandicoot N. Sane Trilogy", "Spyro Reignited Trilogy", "Tony Hawk's Pro Skater 1+2", "Skate", "Skate 2", "Skate 3", "Need for Speed Heat", "Need for Speed Unbound", "Forza Horizon 5", "Forza Motorsport 7", "Assetto Corsa Competizione", "iRacing", "Project CARS 3", "BeamNG.drive", "Euro Truck Simulator 2", "American Truck Simulator", "Cities: Skylines", "SimCity", "Tropico 6", "Planet Coaster", "Zoo Tycoon", "Theme Hospital", "OpenTTD", "Factorio", "Satisfactory", "Dyson Sphere Program", "Oxygen Not Included", "Rimworld", "Crusader Kings III", "Europa Universalis IV", "Hearts of Iron IV", "Stellaris", "Total War: Warhammer III", "Total War: Three Kingdoms", "Mount and Blade II: Bannerlord", "Mount and Blade: Warband", "Kenshi", "Victoria III", "Imperator: Rome", "Age of Empires IV", "StarCraft II", "Warcraft III", "Warcraft III Reforged", "Command and Conquer", "Red Alert 3", "They Are Billions", "Ashes of the Singularity", "Supreme Commander 2", "Dawn of War III", "Company of Heroes 3", "Crush Crush", "The Sims 4", "The Sims 3", "Animal Crossing: New Horizons", "Stardew Valley", "Harvest Moon", "Story of Seasons", "Rune Factory 4", "Rune Factory 5", "Cozy Grove", "Grounded", "Valheim", "Subnautica"];
  const dummyDesign = ["AutoCAD", "Revit", "SketchUp", "Figma", "Illustrator", "InDesign", "CorelDRAW"];
  const dummyDev = ["Backend/Java", "Embedded Systems", "iOS Development", "Unity/Game Dev", "Cloud Engineering", "DevOps"];
  const dummyBrands = ["HP", "Dell", "Lenovo", "Asus", "MSI", "Acer", "Microsoft Surface", "Razer"];
  
  // Student categories - Popular and All options
  const studentEngPop = ["הנדסת מחשבים", "הנדסה חשמלית", "הנדסה מכנית", "הנדסה אזרחית", "הנדסה תעסוקתית"];
  const studentEngAll = ["הנדסת מחשבים", "הנדסה חשמלית", "הנדסה מכנית", "הנדסה אזרחית", "הנדסה תעסוקתית", "ביוטכנולוגיה", "הנדסה סביבתית", "הנדסה כימית", "הנדסה גרעינית", "הנדסת תעופה", "הנדסה ביו-רפואית", "הנדסה עירונית", "הנדסת תנועה ותחבורה", "הנדסה גיאוטכנית"];
  
  const studentDesignPop = ["אדריכלות", "תקשורת חזותית", "עיצוב פנים", "עיצוב אופנה", "עיצוב תעשייתי"];
  const studentDesignAll = ["אדריכלות", "תקשורת חזותית", "עיצוב פנים", "עיצוב אופנה", "עיצוב תעשייתי", "עיצוב ממשק משתמש", "עיצוב גרפיקה לויזואליה", "עיצוב טקסטיל", "עיצוב תכשיטים", "עיצוב מוצר"];
  
  const studentOtherPop = ["משפטים", "ניהול עסקים", "מתמטיקה", "פיזיקה", "כימיה"];
  const studentOtherAll = ["משפטים", "פסיכולוגיה", "תקשורת", "אמנות", "סוציולוגיה", "מדעי המדינה", "ספרות ודקדוק", "פילוסופיה", "גיאוגרפיה", "היסטוריה", "תרבות", "מוזיקה", "ספורט", "קינסיולוגיה", "ניהול עסקים", "תיירות", "סטטיסטיקה", "מתמטיקה", "פיזיקה", "כימיה", "ביולוגיה", "אקולוגיה", "אגרונומיה", "חקלאות", "רפואה", "שיננות", "וטרינריה"];
  
  const dummyStudentCS = ["מדמח כללי", "סייבר ואבטחה", "AI & Data", "מערכות מידע"];

  const pcTypeOptions = [
    { value: 'laptop', label: 'מחשב נייד (Laptop)', icon: 'fas fa-laptop' },
    { value: 'desktop', label: 'מחשב נייח (Desktop)', icon: 'fas fa-desktop' }
  ];

  const useCaseOptions = [
    { value: 'heavy_gaming', label: 'גיימינג ומשחקים', icon: 'fas fa-gamepad' },
    { value: 'video_editing', label: 'עריכת וידאו/גרפיקה', icon: 'fas fa-video' },
    { value: 'programming', label: 'פיתוח תוכנה / AI', icon: 'fas fa-code' },
    { value: 'student', label: 'סטודנט / לימודים', icon: 'fas fa-graduation-cap' },
    { value: 'office_basic', label: 'עבודה משרדית', icon: 'fas fa-briefcase' }
  ];

  const handleSelectCard = (group, value, mode) => {
    setSelections(prev => {
      const updated = { ...prev };
      if (mode === 'single') {
        updated[group] = value;
      } else if (mode === 'multi') {
        if (!Array.isArray(updated[group])) {
          updated[group] = [];
        }
        const currentArray = [...updated[group]];
        const index = currentArray.indexOf(value);
        if (index > -1) {
          currentArray.splice(index, 1);
        } else {
          currentArray.push(value);
        }
        updated[group] = currentArray;
      }
      return updated;
    });
  };

  const handleBudgetChange = (target, flexibility) => {
    const min = target - flexibility;
    const max = target + flexibility;
    setBudget({ target, min, max });
    setSelections(prev => ({
      ...prev,
      Budget: { target, min, max }
    }));
  };

  const formatNumber = (num) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  const handleShowResults = () => {
    const finalSelections = {
      ...selections,
      Budget: budget
    };
    onShowResults(finalSelections);
  };

  return (
    <div className="container">
      <h1>Finder AI: יועץ המחשבים האישי שלך</h1>
      <p className="intro-text">
        ענה על השאלות ואלגוריתם ה-AI שלנו ימצא לך את המחשב המשתלם ביותר.<br />
        <span className="intro-sub">כולל ניתוח מותגים, מערכות הפעלה וביצועים בזמן אמת.</span>
      </p>

      {/* Section 1 */}
      <h2><span className="step-badge">1</span> סוג המחשב והתקציב</h2>

      <h4>איזה מחשב אתה מחפש?</h4>
      <ChoiceGrid 
        options={pcTypeOptions}
        selectedValue={selections['pc-type']}
        onSelect={(value) => handleSelectCard('pc-type', value, 'single')}
        mode="single"
      />

      <h4>הגדרת תקציב וגמישות:</h4>
      <BudgetSlider 
        onBudgetChange={handleBudgetChange}
        initialBudget={6000}
        initialFlexibility={1000}
      />

      {/* Section 2 - Use Cases */}
      <h2><span className="step-badge">2</span> שימושים וביצועים</h2>

      <h4>סמן את השימושים העיקריים:</h4>
      <ChoiceGrid 
        options={useCaseOptions}
        selectedValues={selections['use-case'] || []}
        onSelect={(value) => handleSelectCard('use-case', value, 'multi')}
        mode="multi"
      />

      {/* Sub-sections for use cases */}
      {selections['use-case']?.includes('heavy_gaming') && (
        <div className="sub-section">
          <h4><i className="fas fa-crosshairs"></i> באילו משחקים אתה משחק?</h4>
          
          {/* Popular Games Grid */}
          <div style={{ marginBottom: '15px' }}>
            <p style={{ fontSize: '12px', color: '#666', marginBottom: '10px' }}>משחקים פופולריים:</p>
            <ChoiceGrid 
              options={gamesPop.map(game => ({ value: game, label: game }))}
              selectedValues={selections['sub-game'] || []}
              onSelect={(value) => handleSelectCard('sub-game', value, 'multi')}
              mode="multi"
            />
          </div>

          {/* Selected Games Display */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '15px' }}>
            {selections['sub-game']?.map(game => (
              <div 
                key={game}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '8px 12px',
                  background: '#0077b6',
                  color: 'white',
                  borderRadius: '20px',
                  fontSize: '14px'
                }}
              >
                {game}
                <button
                  onClick={() => handleSelectCard('sub-game', game, 'multi')}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'white',
                    cursor: 'pointer',
                    padding: '0',
                    fontSize: '16px'
                  }}
                >
                  ×
                </button>
              </div>
            ))}
          </div>

          <button 
            onClick={() => setGameSearchOpen(true)}
            style={{ padding: '10px 20px', background: '#0077b6', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold' }}
          >
            <i className="fas fa-search"></i> בחר משחקים ({gamesAll.length} אפשרויות)
          </button>

          {/* Game Search Modal */}
          {gameSearchOpen && (
            <div style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'rgba(0,0,0,0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 1000,
              direction: 'rtl'
            }}>
              <div style={{
                background: 'white',
                borderRadius: '8px',
                width: '90%',
                maxWidth: '600px',
                maxHeight: '80vh',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: '0 10px 40px rgba(0,0,0,0.3)'
              }}>
                {/* Header */}
                <div style={{ padding: '20px', borderBottom: '1px solid #e0e0e0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3 style={{ margin: 0, color: '#0077b6' }}><i className="fas fa-gamepad"></i> בחר משחקים</h3>
                  <button
                    onClick={() => { setGameSearchOpen(false); setGameSearchQuery(''); }}
                    style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer', color: '#666' }}
                  >
                    ×
                  </button>
                </div>

                {/* Search Input */}
                <div style={{ padding: '15px 20px', borderBottom: '1px solid #e0e0e0' }}>
                  <input
                    type="text"
                    placeholder="חפש משחקים..."
                    value={gameSearchQuery}
                    onChange={(e) => setGameSearchQuery(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '12px',
                      fontSize: '14px',
                      border: '1px solid #ccc',
                      borderRadius: '4px',
                      boxSizing: 'border-box',
                      direction: 'rtl',
                      textAlign: 'right'
                    }}
                  />
                </div>

                {/* Games List */}
                <div style={{ flex: 1, overflowY: 'auto', padding: '10px 0' }}>
                  {gamesAll
                    .filter(game => game.toLowerCase().includes(gameSearchQuery.toLowerCase()))
                    .map(game => (
                      <label
                        key={game}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          padding: '12px 20px',
                          borderBottom: '1px solid #f0f0f0',
                          cursor: 'pointer',
                          direction: 'rtl',
                          textAlign: 'right'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.background = '#f9f9f9'}
                        onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                      >
                        <input
                          type="checkbox"
                          checked={selections['sub-game']?.includes(game) || false}
                          onChange={() => handleSelectCard('sub-game', game, 'multi')}
                          style={{ marginRight: '12px', cursor: 'pointer', width: '18px', height: '18px' }}
                        />
                        <span>{game}</span>
                      </label>
                    ))}
                  {gamesAll.filter(game => game.toLowerCase().includes(gameSearchQuery.toLowerCase())).length === 0 && (
                    <div style={{ padding: '40px', textAlign: 'center', color: '#999' }}>
                      לא נמצאו משחקים התואמים לחיפוש
                    </div>
                  )}
                </div>

                {/* Footer */}
                <div style={{ padding: '15px 20px', borderTop: '1px solid #e0e0e0', display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                  <button
                    onClick={() => { setGameSearchOpen(false); setGameSearchQuery(''); }}
                    style={{ padding: '10px 20px', background: '#0077b6', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
                  >
                    סגור
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {selections['use-case']?.includes('video_editing') && (
        <div className="sub-section">
          <h4><i className="fas fa-layer-group"></i> באילו תוכנות אתה משתמש?</h4>
          <ChoiceGrid 
            options={dummyDesign.map(design => ({ value: design, label: design }))}
            selectedValues={selections['sub-design'] || []}
            onSelect={(value) => handleSelectCard('sub-design', value, 'multi')}
            mode="multi"
          />
        </div>
      )}

      {selections['use-case']?.includes('programming') && (
        <div className="sub-section">
          <h4><i className="fas fa-terminal"></i> מהם תחומי הפיתוח שלך?</h4>
          <ChoiceGrid 
            options={dummyDev.map(dev => ({ value: dev, label: dev }))}
            selectedValues={selections['sub-dev'] || []}
            onSelect={(value) => handleSelectCard('sub-dev', value, 'multi')}
            mode="multi"
          />
        </div>
      )}

      {/* Student Sub-section */}
      {selections['use-case']?.includes('student') && (
        <div className="sub-section">
          <h4 style={{ color: '#0077b6' }}><i className="fas fa-university"></i> מהו התחום הכללי של הלימודים?</h4>
          <ChoiceGrid 
            options={[
              { value: 'Engineering', label: 'הנדסה (כללי)', icon: 'fas fa-cogs' },
              { value: 'CS_Tech', label: 'מדעי המחשב וטכנולוגיה', icon: 'fas fa-laptop-code' },
              { value: 'Design_Arch', label: 'אדריכלות ועיצוב', icon: 'fas fa-drafting-compass' },
              { value: 'Science_Med', label: 'רפואה ומדעים', icon: 'fas fa-microscope' },
              { value: 'Business', label: 'כלכלה וניהול', icon: 'fas fa-chart-line' },
              { value: 'Humanities', label: 'מדעי הרוח והחברה', icon: 'fas fa-book' },
              { value: 'Other', label: 'אחר', icon: 'fas fa-ellipsis-h' }
            ]}
            selectedValue={selections['student-general']}
            onSelect={(value) => handleSelectCard('student-general', value, 'single')}
            mode="single"
          />

          {/* Engineering Specific */}
          {selections['student-general'] === 'Engineering' && (
            <div className="sub-section" style={{ backgroundColor: '#fff8e1', borderColor: '#ffe0b2' }}>
              <h4 style={{ color: '#f57c00' }}><i className="fas fa-tools"></i> איזה סוג הנדסה?</h4>
              
              {/* Popular Options */}
              <div style={{ marginBottom: '15px' }}>
                <p style={{ fontSize: '12px', color: '#666', marginBottom: '10px' }}>סוגי הנדסה פופולריים:</p>
                <ChoiceGrid 
                  options={studentEngPop.map(eng => ({ value: eng, label: eng }))}
                  selectedValues={selections['student-spec'] || []}
                  onSelect={(value) => handleSelectCard('student-spec', value, 'multi')}
                  mode="multi"
                />
              </div>

              {/* Selected Items Display */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '15px' }}>
                {selections['student-spec']?.map(item => (
                  <div 
                    key={item}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '8px 12px',
                      background: '#f57c00',
                      color: 'white',
                      borderRadius: '20px',
                      fontSize: '14px'
                    }}
                  >
                    {item}
                    <button
                      onClick={() => handleSelectCard('student-spec', item, 'multi')}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'white',
                        cursor: 'pointer',
                        padding: '0',
                        fontSize: '16px'
                      }}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>

              <button 
                onClick={() => setStudentEngSearchOpen(true)}
                style={{ marginTop: '10px', padding: '8px 15px', background: '#f57c00', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold' }}
              >
                <i className="fas fa-search"></i> בחר סוגי הנדסה ({studentEngAll.length} אפשרויות)
              </button>

              {/* Search Modal */}
              {studentEngSearchOpen && (
                <div style={{
                  position: 'fixed',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  background: 'rgba(0,0,0,0.5)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 1000,
                  direction: 'rtl'
                }}>
                  <div style={{
                    background: 'white',
                    borderRadius: '8px',
                    width: '90%',
                    maxWidth: '600px',
                    maxHeight: '80vh',
                    display: 'flex',
                    flexDirection: 'column',
                    boxShadow: '0 10px 40px rgba(0,0,0,0.3)'
                  }}>
                    {/* Header */}
                    <div style={{ padding: '20px', borderBottom: '1px solid #e0e0e0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <h3 style={{ margin: 0, color: '#f57c00' }}><i className="fas fa-tools"></i> בחר סוגי הנדסה</h3>
                      <button
                        onClick={() => { setStudentEngSearchOpen(false); setStudentEngSearchQuery(''); }}
                        style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer', color: '#666' }}
                      >
                        ×
                      </button>
                    </div>

                    {/* Search Input */}
                    <div style={{ padding: '15px 20px', borderBottom: '1px solid #e0e0e0' }}>
                      <input
                        type="text"
                        placeholder="חפש סוג הנדסה..."
                        value={studentEngSearchQuery}
                        onChange={(e) => setStudentEngSearchQuery(e.target.value)}
                        style={{
                          width: '100%',
                          padding: '12px',
                          fontSize: '14px',
                          border: '1px solid #ccc',
                          borderRadius: '4px',
                          boxSizing: 'border-box',
                          direction: 'rtl',
                          textAlign: 'right'
                        }}
                      />
                    </div>

                    {/* Items List */}
                    <div style={{ flex: 1, overflowY: 'auto', padding: '10px 0' }}>
                      {studentEngAll
                        .filter(eng => eng.toLowerCase().includes(studentEngSearchQuery.toLowerCase()))
                        .map(eng => (
                          <label
                            key={eng}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              padding: '12px 20px',
                              borderBottom: '1px solid #f0f0f0',
                              cursor: 'pointer',
                              direction: 'rtl',
                              textAlign: 'right'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.background = '#f9f9f9'}
                            onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                          >
                            <input
                              type="checkbox"
                              checked={selections['student-spec']?.includes(eng) || false}
                              onChange={() => handleSelectCard('student-spec', eng, 'multi')}
                              style={{ marginRight: '12px', cursor: 'pointer', width: '18px', height: '18px' }}
                            />
                            <span>{eng}</span>
                          </label>
                        ))}
                      {studentEngAll.filter(eng => eng.toLowerCase().includes(studentEngSearchQuery.toLowerCase())).length === 0 && (
                        <div style={{ padding: '40px', textAlign: 'center', color: '#999' }}>
                          לא נמצאו סוגי הנדסה התואמים לחיפוש
                        </div>
                      )}
                    </div>

                    {/* Footer */}
                    <div style={{ padding: '15px 20px', borderTop: '1px solid #e0e0e0', display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                      <button
                        onClick={() => { setStudentEngSearchOpen(false); setStudentEngSearchQuery(''); }}
                        style={{ padding: '10px 20px', background: '#f57c00', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
                      >
                        סגור
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* CS & Tech Specific */}
          {selections['student-general'] === 'CS_Tech' && (
            <div className="sub-section" style={{ backgroundColor: '#e1f5fe', borderColor: '#b3e5fc' }}>
              <h4 style={{ color: '#0288d1' }}><i className="fas fa-code-branch"></i> התמחות ראשית?</h4>
              <ChoiceGrid 
                options={dummyStudentCS.map(cs => ({ value: cs, label: cs }))}
                selectedValues={selections['student-spec'] || []}
                onSelect={(value) => handleSelectCard('student-spec', value, 'multi')}
                mode="multi"
              />
            </div>
          )}

          {/* Design & Architecture Specific */}
          {selections['student-general'] === 'Design_Arch' && (
            <div className="sub-section" style={{ backgroundColor: '#fce4ec', borderColor: '#f8bbd0' }}>
              <h4 style={{ color: '#c2185b' }}><i className="fas fa-pencil-ruler"></i> תחום עיצוב?</h4>
              
              {/* Popular Options */}
              <div style={{ marginBottom: '15px' }}>
                <p style={{ fontSize: '12px', color: '#666', marginBottom: '10px' }}>תחומי עיצוב פופולריים:</p>
                <ChoiceGrid 
                  options={studentDesignPop.map(design => ({ value: design, label: design }))}
                  selectedValues={selections['student-spec'] || []}
                  onSelect={(value) => handleSelectCard('student-spec', value, 'multi')}
                  mode="multi"
                />
              </div>

              {/* Selected Items Display */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '15px' }}>
                {selections['student-spec']?.map(item => (
                  <div 
                    key={item}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '8px 12px',
                      background: '#c2185b',
                      color: 'white',
                      borderRadius: '20px',
                      fontSize: '14px'
                    }}
                  >
                    {item}
                    <button
                      onClick={() => handleSelectCard('student-spec', item, 'multi')}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'white',
                        cursor: 'pointer',
                        padding: '0',
                        fontSize: '16px'
                      }}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>

              <button 
                onClick={() => setStudentDesignSearchOpen(true)}
                style={{ marginTop: '10px', padding: '8px 15px', background: '#c2185b', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold' }}
              >
                <i className="fas fa-search"></i> בחר תחומי עיצוב ({studentDesignAll.length} אפשרויות)
              </button>

              {/* Search Modal */}
              {studentDesignSearchOpen && (
                <div style={{
                  position: 'fixed',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  background: 'rgba(0,0,0,0.5)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 1000,
                  direction: 'rtl'
                }}>
                  <div style={{
                    background: 'white',
                    borderRadius: '8px',
                    width: '90%',
                    maxWidth: '600px',
                    maxHeight: '80vh',
                    display: 'flex',
                    flexDirection: 'column',
                    boxShadow: '0 10px 40px rgba(0,0,0,0.3)'
                  }}>
                    {/* Header */}
                    <div style={{ padding: '20px', borderBottom: '1px solid #e0e0e0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <h3 style={{ margin: 0, color: '#c2185b' }}><i className="fas fa-pencil-ruler"></i> בחר תחומי עיצוב</h3>
                      <button
                        onClick={() => { setStudentDesignSearchOpen(false); setStudentDesignSearchQuery(''); }}
                        style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer', color: '#666' }}
                      >
                        ×
                      </button>
                    </div>

                    {/* Search Input */}
                    <div style={{ padding: '15px 20px', borderBottom: '1px solid #e0e0e0' }}>
                      <input
                        type="text"
                        placeholder="חפש תחום עיצוב..."
                        value={studentDesignSearchQuery}
                        onChange={(e) => setStudentDesignSearchQuery(e.target.value)}
                        style={{
                          width: '100%',
                          padding: '12px',
                          fontSize: '14px',
                          border: '1px solid #ccc',
                          borderRadius: '4px',
                          boxSizing: 'border-box',
                          direction: 'rtl',
                          textAlign: 'right'
                        }}
                      />
                    </div>

                    {/* Items List */}
                    <div style={{ flex: 1, overflowY: 'auto', padding: '10px 0' }}>
                      {studentDesignAll
                        .filter(design => design.toLowerCase().includes(studentDesignSearchQuery.toLowerCase()))
                        .map(design => (
                          <label
                            key={design}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              padding: '12px 20px',
                              borderBottom: '1px solid #f0f0f0',
                              cursor: 'pointer',
                              direction: 'rtl',
                              textAlign: 'right'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.background = '#f9f9f9'}
                            onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                          >
                            <input
                              type="checkbox"
                              checked={selections['student-spec']?.includes(design) || false}
                              onChange={() => handleSelectCard('student-spec', design, 'multi')}
                              style={{ marginRight: '12px', cursor: 'pointer', width: '18px', height: '18px' }}
                            />
                            <span>{design}</span>
                          </label>
                        ))}
                      {studentDesignAll.filter(design => design.toLowerCase().includes(studentDesignSearchQuery.toLowerCase())).length === 0 && (
                        <div style={{ padding: '40px', textAlign: 'center', color: '#999' }}>
                          לא נמצאו תחומי עיצוב התואמים לחיפוש
                        </div>
                      )}
                    </div>

                    {/* Footer */}
                    <div style={{ padding: '15px 20px', borderTop: '1px solid #e0e0e0', display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                      <button
                        onClick={() => { setStudentDesignSearchOpen(false); setStudentDesignSearchQuery(''); }}
                        style={{ padding: '10px 20px', background: '#c2185b', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
                      >
                        סגור
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Other General Studies */}
          {selections['student-general'] === 'Other' && (
            <div className="sub-section">
              <h4 style={{ color: '#0077b6' }}><i className="fas fa-book-open"></i> בחר תחומים:</h4>
              
              {/* Popular Options */}
              <div style={{ marginBottom: '15px' }}>
                <p style={{ fontSize: '12px', color: '#666', marginBottom: '10px' }}>תחומים פופולריים:</p>
                <ChoiceGrid 
                  options={studentOtherPop.map(other => ({ value: other, label: other }))}
                  selectedValues={selections['student-spec'] || []}
                  onSelect={(value) => handleSelectCard('student-spec', value, 'multi')}
                  mode="multi"
                />
              </div>

              {/* Selected Items Display */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '15px' }}>
                {selections['student-spec']?.map(item => (
                  <div 
                    key={item}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '8px 12px',
                      background: '#0077b6',
                      color: 'white',
                      borderRadius: '20px',
                      fontSize: '14px'
                    }}
                  >
                    {item}
                    <button
                      onClick={() => handleSelectCard('student-spec', item, 'multi')}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'white',
                        cursor: 'pointer',
                        padding: '0',
                        fontSize: '16px'
                      }}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>

              <button 
                onClick={() => setStudentOtherSearchOpen(true)}
                style={{ marginTop: '10px', padding: '8px 15px', background: '#0077b6', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold' }}
              >
                <i className="fas fa-search"></i> בחר תחומים ({studentOtherAll.length} אפשרויות)
              </button>

              {/* Search Modal */}
              {studentOtherSearchOpen && (
                <div style={{
                  position: 'fixed',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  background: 'rgba(0,0,0,0.5)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 1000,
                  direction: 'rtl'
                }}>
                  <div style={{
                    background: 'white',
                    borderRadius: '8px',
                    width: '90%',
                    maxWidth: '600px',
                    maxHeight: '80vh',
                    display: 'flex',
                    flexDirection: 'column',
                    boxShadow: '0 10px 40px rgba(0,0,0,0.3)'
                  }}>
                    {/* Header */}
                    <div style={{ padding: '20px', borderBottom: '1px solid #e0e0e0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <h3 style={{ margin: 0, color: '#0077b6' }}><i className="fas fa-book-open"></i> בחר תחומים</h3>
                      <button
                        onClick={() => { setStudentOtherSearchOpen(false); setStudentOtherSearchQuery(''); }}
                        style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer', color: '#666' }}
                      >
                        ×
                      </button>
                    </div>

                    {/* Search Input */}
                    <div style={{ padding: '15px 20px', borderBottom: '1px solid #e0e0e0' }}>
                      <input
                        type="text"
                        placeholder="חפש תחום..."
                        value={studentOtherSearchQuery}
                        onChange={(e) => setStudentOtherSearchQuery(e.target.value)}
                        style={{
                          width: '100%',
                          padding: '12px',
                          fontSize: '14px',
                          border: '1px solid #ccc',
                          borderRadius: '4px',
                          boxSizing: 'border-box',
                          direction: 'rtl',
                          textAlign: 'right'
                        }}
                      />
                    </div>

                    {/* Items List */}
                    <div style={{ flex: 1, overflowY: 'auto', padding: '10px 0' }}>
                      {studentOtherAll
                        .filter(other => other.toLowerCase().includes(studentOtherSearchQuery.toLowerCase()))
                        .map(other => (
                          <label
                            key={other}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              padding: '12px 20px',
                              borderBottom: '1px solid #f0f0f0',
                              cursor: 'pointer',
                              direction: 'rtl',
                              textAlign: 'right'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.background = '#f9f9f9'}
                            onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                          >
                            <input
                              type="checkbox"
                              checked={selections['student-spec']?.includes(other) || false}
                              onChange={() => handleSelectCard('student-spec', other, 'multi')}
                              style={{ marginRight: '12px', cursor: 'pointer', width: '18px', height: '18px' }}
                            />
                            <span>{other}</span>
                          </label>
                        ))}
                      {studentOtherAll.filter(other => other.toLowerCase().includes(studentOtherSearchQuery.toLowerCase())).length === 0 && (
                        <div style={{ padding: '40px', textAlign: 'center', color: '#999' }}>
                          לא נמצאו תחומים התואמים לחיפוש
                        </div>
                      )}
                    </div>

                    {/* Footer */}
                    <div style={{ padding: '15px 20px', borderTop: '1px solid #e0e0e0', display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                      <button
                        onClick={() => { setStudentOtherSearchOpen(false); setStudentOtherSearchQuery(''); }}
                        style={{ padding: '10px 20px', background: '#0077b6', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
                      >
                        סגור
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Section 3 - Lifestyle */}
      {selections['pc-type'] === 'laptop' && (
        <>
          <h2><span className="step-badge">3</span> סגנון חיים ונוחות</h2>

          <h4><i className="fas fa-weight-hanging"></i> כמה הניידות קריטית?</h4>
          <ChoiceGrid 
            options={[
              { value: 'Ultrabook', label: 'קל מאוד (Ultrabook)', icon: 'fas fa-feather-alt' },
              { value: 'Balanced', label: 'מאוזן (עד 2.2 ק"ג)', icon: 'fas fa-balance-scale' },
              { value: 'DesktopReplacement', label: 'לא קריטי (תחליף שולחני)', icon: 'fas fa-dumbbell' }
            ]}
            selectedValue={selections['weight']}
            onSelect={(value) => handleSelectCard('weight', value, 'single')}
            mode="single"
          />

          <h4><i className="fas fa-battery-bolt"></i> דרישות סוללה:</h4>
          <ChoiceGrid 
            options={[
              { value: 'Standard', label: 'סטנדרטי (3-5 שעות)', icon: 'fas fa-hourglass-half' },
              { value: 'WorkDay', label: 'יום עבודה (6-9 שעות)', icon: 'fas fa-sun' },
              { value: 'Maximal', label: 'מקסימלי (10+ שעות)', icon: 'fas fa-infinity' }
            ]}
            selectedValue={selections['battery']}
            onSelect={(value) => handleSelectCard('battery', value, 'single')}
            mode="single"
          />

          <h4><i className="fas fa-expand"></i> גודל מסך מועדף:</h4>
          <ChoiceGrid 
            options={[
              { value: '13-14', label: "13-14 אינץ' (קומפקטי)", icon: 'fas fa-mobile-alt' },
              { value: '15-16', label: "15-16 אינץ' (הסטנדרט)", icon: 'fas fa-laptop' },
              { value: '17-18', label: "17-18 אינץ' (ענק)", icon: 'fas fa-desktop' }
            ]}
            selectedValue={selections['screen-size-lap']}
            onSelect={(value) => handleSelectCard('screen-size-lap', value, 'single')}
            mode="single"
          />
        </>
      )}

      {/* Section 3 - Desktop Lifestyle */}
      {selections['pc-type'] === 'desktop' && (
        <>
          <h2><span className="step-badge">3</span> סגנון חיים ונוחות</h2>

          <h4><i className="fas fa-microchip"></i> גודל מארז (Form Factor):</h4>
          <ChoiceGrid 
            options={[
              { value: 'MiniPC', label: 'Mini PC (זעיר)', icon: 'fas fa-box-open' },
              { value: 'MidTower', label: 'Mid Tower (רגיל)', icon: 'fas fa-cube' },
              { value: 'FullTower', label: 'Full Tower (מקסימום קירור)', icon: 'fas fa-igloo' }
            ]}
            selectedValue={selections['size']}
            onSelect={(value) => handleSelectCard('size', value, 'single')}
            mode="single"
          />

          <h4><i className="fas fa-wifi"></i> תקשורת:</h4>
          <ChoiceGrid 
            options={[
              { value: 'LAN Only', label: 'חיבור כבל (LAN) בלבד', icon: 'fas fa-network-wired' },
              { value: 'WiFi+BT', label: 'חובה WiFi ו-Bluetooth', icon: 'fas fa-wifi' }
            ]}
            selectedValue={selections['connectivity-des']}
            onSelect={(value) => handleSelectCard('connectivity-des', value, 'single')}
            mode="single"
          />

          <h4><i className="fas fa-hdd"></i> נפח אחסון:</h4>
          <ChoiceGrid 
            options={[
              { value: '1TB SSD', label: 'סטנדרטי (1TB SSD)', icon: 'fas fa-save' },
              { value: '2TB SSD', label: 'גדול (2TB SSD)', icon: 'fas fa-database' },
              { value: 'SSD+HDD', label: 'משולב (SSD + HDD לגיבוי)', icon: 'fas fa-layer-group' }
            ]}
            selectedValue={selections['des-storage']}
            onSelect={(value) => handleSelectCard('des-storage', value, 'single')}
            mode="single"
          />

          <h4><i className="fas fa-volume-mute"></i> שקט וקירור:</h4>
          <ChoiceGrid 
            options={[
              { value: 'VeryQuiet', label: 'שקט מאוד (קירור מים/אוויר שקט)', icon: 'fas fa-wind' },
              { value: 'Standard', label: 'סטנדרטי (מאוזן)', icon: 'fas fa-fan' },
              { value: 'PerformanceFirst', label: 'ביצועים קודמים לשקט', icon: 'fas fa-bolt' }
            ]}
            selectedValue={selections['des-noise']}
            onSelect={(value) => handleSelectCard('des-noise', value, 'single')}
            mode="single"
          />

          <h4><i className="fas fa-keyboard"></i> האם לכלול ציוד היקפי?</h4>
          <ChoiceGrid 
            options={[
              { value: 'No', label: 'לא, רק מחשב', icon: 'fas fa-times-circle' },
              { value: 'Yes', label: 'כן, הוסף ציוד', icon: 'fas fa-check-circle' }
            ]}
            selectedValue={selections['peripherals-main']}
            onSelect={(value) => handleSelectCard('peripherals-main', value, 'single')}
            mode="single"
          />

          {/* Peripherals Sub-section */}
          {selections['peripherals-main'] === 'Yes' && (
            <div className="sub-section">
              <h4 style={{ color: '#0077b6', marginTop: '0' }}><i className="fas fa-mouse-pointer"></i> בחר את הציוד הנדרש (בחירה מרובה):</h4>
              <ChoiceGrid 
                options={[
                  { value: 'Monitor', label: 'מסך (Monitor)', icon: 'fas fa-tv' },
                  { value: 'Keyboard', label: 'מקלדת', icon: 'fas fa-keyboard' },
                  { value: 'Mouse', label: 'עכבר', icon: 'fas fa-mouse-pointer' },
                  { value: 'Headphones', label: 'אוזניות', icon: 'fas fa-headset' },
                  { value: 'Speakers', label: 'רמקולים', icon: 'fas fa-volume-up' },
                  { value: 'Webcam', label: 'מצלמת רשת', icon: 'fas fa-video' },
                  { value: 'DesktopMic', label: 'מיקרופון שולחני', icon: 'fas fa-microphone' }
                ]}
                selectedValues={selections['peri-items'] || []}
                onSelect={(value) => handleSelectCard('peri-items', value, 'multi')}
                mode="multi"
              />

              <h4><i className="fas fa-tag"></i> תקציב לציוד היקפי:</h4>
              <div style={{ padding: '0 10px' }}>
                <input 
                  type="range" 
                  min="200" 
                  max="5000" 
                  step="100" 
                  value={selections['peri-budget'] || 1000}
                  onChange={(e) => handleSelectCard('peri-budget', parseInt(e.target.value), 'single')}
                />
                <p style={{ textAlign: 'center', fontWeight: 'bold', color: 'var(--primary-color)' }}>
                  {formatNumber(selections['peri-budget'] || 1000)} ₪
                </p>
              </div>
            </div>
          )}
        </>
      )}

      {/* Section 4 - Advanced Preferences */}
      <h2><span className="step-badge">4</span> העדפות מתקדמות</h2>

      <h4><i className="fas fa-tags"></i> העדפת מותג / יצרן:</h4>
      <ChoiceGrid 
        options={[
          { value: 'Best Value', label: 'התמורה הכי טובה למחיר', icon: 'fas fa-award' },
          { value: 'Dell/HP/Lenovo', label: 'Dell / HP / Lenovo', icon: 'fas fa-building' },
          { value: 'Apple (Mac)', label: 'Apple (Mac)', icon: 'fab fa-apple' },
          { value: 'Asus/MSI', label: 'Asus / MSI (גיימינג)', icon: 'fas fa-skull' }
        ]}
        selectedValue={selections['brand']}
        onSelect={(value) => handleSelectCard('brand', value, 'single')}
        mode="single"
      />

      <h4><i className="fab fa-windows"></i> מערכת הפעלה מועדפת:</h4>
      <ChoiceGrid 
        options={[
          { value: 'Windows', label: 'Windows (כללי)', icon: 'fab fa-windows' },
          { value: 'No OS', label: 'ללא מערכת (חסכון כספי)', icon: 'fas fa-ban' },
          { value: 'macOS', label: 'macOS', icon: 'fas fa-laptop-code' }
        ]}
        selectedValue={selections['os']}
        onSelect={(value) => handleSelectCard('os', value, 'single')}
        mode="single"
      />

      <h4><i className="fas fa-palette"></i> נראות ועיצוב:</h4>
      <ChoiceGrid 
        options={[
          { value: 'GamingRGB', label: 'גיימינג (תאורת RGB)', icon: 'fas fa-magic' },
          { value: 'Solid', label: 'נקי וסולידי (משרדי)', icon: 'fas fa-user-tie' },
          { value: 'PremiumSlim', label: 'יוקרתי ודק (Premium)', icon: 'fas fa-gem' }
        ]}
        selectedValue={selections['design-style']}
        onSelect={(value) => handleSelectCard('design-style', value, 'single')}
        mode="single"
      />

      <button className="main-button" onClick={handleShowResults}>
        🔍 שקלל נתונים ומצא מחשב
      </button>
    </div>
  );
};

export default SelectionPage;
