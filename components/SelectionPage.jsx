import React, { useState, useEffect } from 'react';
import ChoiceCard from './ChoiceCard';
import BudgetSlider from './BudgetSlider';
import ChoiceGrid from './ChoiceGrid';
import Dropdown from './Dropdown';

const SelectionPage = ({ onShowResults }) => {
  const [selections, setSelections] = useState({});
  const [budget, setBudget] = useState({ target: 6000, min: 5000, max: 7000 });

  // Dummy data
  const dummyGames = ["Starfield", "Baldur's Gate 3", "Cyberpunk 2077", "Hogwarts Legacy", "Elden Ring", "Red Dead Redemption 2", "The Witcher 3", "Apex Legends", "Dota 2", "League of Legends", "Counter-Strike 2", "Valorant", "Fortnite", "Call of Duty Modern Warfare III", "Call of Duty Black Ops Cold War", "Call of Duty Warzone 2", "Battlefield 2042", "Rainbow Six Siege", "Overwatch 2", "Team Fortress 2", "Minecraft", "GTA V", "GTA Online", "Palworld", "Dragon Age Inquisition", "Dragon's Dogma 2", "Monster Hunter World", "Monster Hunter Rise", "Monster Hunter Wilds", "Dark Souls III", "Sekiro Shadows Die Twice", "Bloodborne", "Final Fantasy XVI", "Final Fantasy XV", "Kingdom Hearts III", "Persona 5 Royal", "Persona 4 Golden", "Fire Emblem Three Houses", "The Legend of Zelda Tears of the Kingdom", "The Legend of Zelda Breath of the Wild", "Hades", "Hollow Knight", "Celeste", "Stardew Valley", "Animal Crossing New Horizons", "Splatoon 3", "Mario Kart 8 Deluxe", "Super Smash Bros Ultimate", "Tekken 8", "Street Fighter 6", "Mortal Kombat 1", "Soul Calibur VI", "Dead or Alive 6", "The Sims 4", "Cities Skylines", "Civilization VI", "Total War Warhammer III", "Age of Empires IV", "Starcraft II", "StarCraft Remastered", "Diablo IV", "Diablo Immortal", "Path of Exile 2", "Lost Ark", "World of Warcraft Dragonflight", "Final Fantasy XIV", "Elder Scrolls Online", "Guild Wars 2", "Black Desert Online", "New World", "Albion Online", "RuneScape 3", "Unreal Engine 5 Showcase", "Quake Champions", "Doom Eternal", "Doom Eternal The Ancient Gods", "Wolfenstein Youngblood", "Rage 2", "Metro Exodus", "Stalker 2 Heart of Chornobyl", "S.T.A.L.K.E.R Clear Sky", "Half-Life Alyx", "Portal 2", "The Orange Box", "Bioshock Infinite", "Dishonored 2", "Deathloop", "Prey", "Crysis Remastered", "Crysis 3 Remastered", "Far Cry 6", "Far Cry New Dawn", "Far Cry Blood Dragon", "Watch Dogs Legion", "Splinter Cell Blacklist", "Assassin's Creed Mirage", "Assassin's Creed Valhalla", "Assassin's Creed Odyssey", "Prince of Persia The Lost Crown", "Uncharted Legacy of Thieves Collection", "The Last of Us Part I", "The Last of Us Part II", "God of War Ragnarök", "God of War 2018", "Horizon Forbidden West", "Horizon Zero Dawn", "Spider-Man Miles Morales", "Marvel's Spider-Man 2", "Death Stranding", "Death Stranding 2 On the Beach", "Halo Infinite", "Halo Master Chief Collection", "Forza Motorsport 2023", "Forza Horizon 5", "Forza Horizon 4", "Gran Turismo 7", "Assetto Corsa Competizione", "iRacing", "Truck Simulator 2", "Euro Truck Simulator 2", "American Truck Simulator", "Flight Simulator 2024", "Microsoft Flight Simulator", "Kerbal Space Program", "No Man's Sky", "Star Citizen", "Outer Wilds", "Subnautica", "Grounded", "Valheim", "V Rising", "Rust", "DayZ", "Escape from Tarkov", "Warframe", "Destiny 2", "Helldivers 2", "Deep Rock Galactic", "Left 4 Dead 2", "Back 4 Blood", "Payday 2", "Payday 3", "Killing Floor 2", "The Forest", "Sons of the Forest", "Alan Wake 2", "Control", "Psychonauts 2", "It Takes Two", "A Way Out", "Unravel", "Little Nightmares", "Little Nightmares II", "Limbo", "Inside", "Playdead", "Braid", "The Stanley Parable", "Portal", "Quantum Break", "Remedy Control", "Life is Strange True Colors", "Tell Me Why", "What Remains of Edith Finch", "To the Moon"];
  
  const dummyDesign = ["AutoCAD", "Revit", "SketchUp", "Figma", "Illustrator", "InDesign", "CorelDRAW"];
  const dummyDev = ["Backend/Java", "Embedded Systems", "iOS Development", "Unity/Game Dev", "Cloud Engineering", "DevOps"];
  const dummyBrands = ["HP", "Dell", "Lenovo", "Asus", "MSI", "Acer", "Microsoft Surface", "Razer", "Gigabyte", "Alienware"];
  const dummyStudentGeneral = ["משפטים", "פסיכולוגיה", "תקשורת", "אמנות", "סוציולוגיה", "מדעי המדינה", "ספרות ודקדוק", "פילוסופיה", "גיאוגרפיה", "היסטוריה", "תרבות", "מוזיקה", "ספורט", "קינסיולוגיה", "ניהול עסקים", "תיירות", "סטטיסטיקה", "מתמטיקה", "פיזיקה", "כימיה", "ביולוגיה", "אקולוגיה", "אגרונומיה"];
  const dummyStudentEng = ["ביוטכנולוגיה", "הנדסה סביבתית", "הנדסה כימית", "הנדסה גרעינית", "הנדסת תעופה", "הנדסה ביו-רפואית", "הנדסת מחשבים", "הנדסה עירונית", "הנדסת תנועה ותחבורה"];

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
        if (!updated[group]) updated[group] = [];
        if (Array.isArray(updated[group])) {
          const index = updated[group].indexOf(value);
          if (index > -1) {
            updated[group].splice(index, 1);
          } else {
            updated[group].push(value);
          }
        }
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
      <p style={{ textAlign: 'center', marginBottom: '40px', color: '#666', fontSize: '1.1em' }}>
        ענה על השאלות ואלגוריתם ה-AI שלנו ימצא לך את המחשב המשתלם ביותר.<br />
        <span style={{ fontSize: '0.9em', color: '#888' }}>כולל ניתוח מותגים, מערכות הפעלה וביצועים בזמן אמת.</span>
      </p>

      {/* Section 1 */}
      <h2><span className="step-badge">1</span> סוג המחשב והתקציב</h2>

      <h4 style={{ color: '#444' }}>איזה מחשב אתה מחפש?</h4>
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

      {/* Sub-sections for use cases - Gaming */}
      {selections['use-case']?.includes('heavy_gaming') && (
        <div className="sub-section">
          <h4 style={{ color: '#0077b6' }}><i className="fas fa-crosshairs"></i> באילו משחקים אתה משחק? (ניתן לבחור כמה)</h4>
          <ChoiceGrid 
            options={dummyGames.map(game => ({ value: game, label: game }))}
            selectedValues={selections['sub-game'] || []}
            onSelect={(value) => handleSelectCard('sub-game', value, 'multi')}
            mode="multi"
          />
        </div>
      )}

      {/* Sub-sections for use cases - Design */}
      {selections['use-case']?.includes('video_editing') && (
        <div className="sub-section">
          <h4 style={{ color: '#0077b6' }}><i className="fas fa-layer-group"></i> באילו תוכנות אתה משתמש?</h4>
          <ChoiceGrid 
            options={dummyDesign.map(design => ({ value: design, label: design }))}
            selectedValues={selections['sub-design'] || []}
            onSelect={(value) => handleSelectCard('sub-design', value, 'multi')}
            mode="multi"
          />
        </div>
      )}

      {/* Sub-sections for use cases - Development */}
      {selections['use-case']?.includes('programming') && (
        <div className="sub-section">
          <h4 style={{ color: '#0077b6' }}><i className="fas fa-terminal"></i> מהם תחומי הפיתוח שלך?</h4>
          <ChoiceGrid 
            options={dummyDev.map(dev => ({ value: dev, label: dev }))}
            selectedValues={selections['sub-dev'] || []}
            onSelect={(value) => handleSelectCard('sub-dev', value, 'multi')}
            mode="multi"
          />
        </div>
      )}

      {/* Section 3 - Lifestyle (for Laptop) */}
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
              { value: '13-14', label: '13-14 אינץ\' (קומפקטי)', icon: 'fas fa-mobile-alt' },
              { value: '15-16', label: '15-16 אינץ\' (הסטנדרט)', icon: 'fas fa-laptop' },
              { value: '17-18', label: '17-18 אינץ\' (ענק)', icon: 'fas fa-desktop' }
            ]}
            selectedValue={selections['screen-size-lap']}
            onSelect={(value) => handleSelectCard('screen-size-lap', value, 'single')}
            mode="single"
          />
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
