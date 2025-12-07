# Finder AI - React Version

מערכת המלצות מחשבים חכמה בנויה ב-React

## תיקייה שלך הכוללת:
- `/src/` - כל קוד React
  - `App.jsx` - הקומפוננטה הראשית
  - `main.jsx` - entry point
  - `App.css` - סגנונות
  - `/pages/` - עמודים
    - `SelectionPage.jsx` - עמוד הבחירות
    - `ResultsPage.jsx` - עמוד התוצאות
  - `/components/` - קומפוננטות משנה
    - `BudgetSlider.jsx` - סליידר תקציב
    - `ChoiceGrid.jsx` - רשת בחירות
  - `/styles/` - סגנונות CSS
- `index.html` - HTML root
- `package.json` - dependency manifest
- `vite.config.js` - הגדרות Vite

## התקנה והרצה:

```bash
npm install
npm run dev
```

## בנייה ל-production:

```bash
npm run build
npm run preview
```

## מבנה React:
הקוד מתורגם ל-React ללא שינוי לוגי, אך עם בנייה מודולרית:
- כל קומפוננטה בקובץ נפרד
- State management עם useState hooks
- Props passing בין קומפוננטות
- CSS organized properly

כל התכונות המקוריות נשמרו כמו שהיו.
