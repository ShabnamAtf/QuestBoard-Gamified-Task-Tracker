# QuestBoard – Gamified Task Tracker

A simple **gamified productivity web app** built with HTML, CSS, and JavaScript.  
You can turn your daily tasks into **quests**, earn **XP**, level up, and unlock **badges**.

## Features

- Add new quests with difficulty:
  - Easy (10 XP)
  - Medium (25 XP)
  - Hard (50 XP)
- Complete quests to earn XP
- Automatic **leveling system**:
  - Level = floor(XP / 100) + 1
  - Progress bar shows XP towards the next level
- **Badges** based on your total XP:
  - Getting Started (>= 10 XP)
  - On a Roll (>= 100 XP)
  - Master of Focus (>= 500 XP)
- State is saved in **localStorage** so your quests and XP persist between sessions

## Tech Stack

- HTML5
- CSS3 (no frameworks)
- Vanilla JavaScript (no external libraries)

## How to Run

1. Clone this repository or download the files:

   ```bash
   git clone https://github.com/<your-username>/questboard-gamification.git
   cd questboard-gamification
   ```

2. Open `index.html` in your browser (double-click or drag into the browser).

3. Start adding quests and leveling up 🚀

## Folder Structure

```text
.
├─ index.html     # Main page
├─ styles.css     # Styling (layout, colors, responsive design)
├─ script.js      # Game logic (XP, levels, badges, localStorage)
└─ README.md      # Project description
```

## Possible Extensions

- Add user profiles
- Add streaks and daily rewards
- Connect to a backend (Node.js / Python) to sync data across devices
- Add animations, sound effects, or more badge types

## License

You can use, modify, and share this project freely. If you like it, a star ⭐ on GitHub is appreciated.
