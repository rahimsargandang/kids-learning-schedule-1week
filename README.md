# Kids Learning Schedule

A colorful, interactive weekly learning schedule web application designed for children ages 4-6. Plan fun learning activities for each day of the week with engaging topics and age-appropriate activities.

![Kids Learning Schedule](https://img.shields.io/badge/Ages-4--6-brightgreen) ![Next.js](https://img.shields.io/badge/Next.js-14-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8)

## Features

### Weekly Schedule (Mon-Fri)
- Visual calendar showing 5 learning days
- Each day has 1.5 hours of learning activities
- Click any day to view and manage its schedule

### 8 Learning Topics
| Topic | Icon | Description |
|-------|------|-------------|
| Numbers | 🔢 | Counting, number recognition, basic math |
| Animals | 🦁 | Animal sounds, habitats, characteristics |
| Food | 🍎 | Healthy eating, food groups, nutrition |
| Colors | 🎨 | Color recognition, mixing, patterns |
| Shapes | ⭐ | Shape identification, patterns, spatial awareness |
| Letters | 📚 | Alphabet, phonics, early reading |
| Nature | 🌻 | Plants, weather, environment |
| Music | 🎵 | Rhythm, instruments, movement |

### Activity Generator
- Randomly suggests 3-4 activities per topic
- Activities fit within the 1.5-hour daily schedule
- **Activity Types:**
  - 🎮 Games - Interactive learning games
  - ✂️ Crafts - Hands-on creative projects
  - 📺 Videos - Educational video content
  - 📝 Worksheets - Printable learning sheets
  - 🏃 Physical Activities - Movement and exercise
  - 📖 Story Time - Reading and storytelling

### Additional Features
- **Shuffle Button** - Get new activity suggestions anytime
- **Progress Tracker** - See how many days are planned
- **Data Persistence** - Schedule saves automatically to browser storage
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Kid-Friendly UI** - Bright colors, large buttons, fun animations

## Tech Stack

- **Framework:** [Next.js 14](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Storage:** Browser LocalStorage (no backend required)

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/rahimsargandang/kids-learning-schedule-1week.git
cd kids-learning-schedule-1week
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── globals.css       # Global styles and animations
│   ├── layout.tsx        # Root layout with metadata
│   └── page.tsx          # Main schedule page
├── components/
│   ├── ActivityList.tsx      # Displays generated activities
│   ├── DayCard.tsx           # Individual day card (unused)
│   ├── TopicSelector.tsx     # Topic selection modal
│   └── WeeklySchedule.tsx    # Main schedule component
├── lib/
│   ├── activities.ts     # Activity database (80+ activities)
│   ├── storage.ts        # LocalStorage utilities
│   └── types.ts          # TypeScript type definitions
├── tailwind.config.ts    # Tailwind configuration
└── package.json
```

## How to Use

1. **Select a Day** - Click on any day card (Monday-Friday)
2. **Pick a Topic** - Choose from 8 learning topics
3. **View Activities** - See randomly generated activities for that topic
4. **Shuffle** - Click the shuffle button to get different activities
5. **Plan the Week** - Repeat for all 5 days to complete your schedule

## Screenshots

### Weekly View
All 5 days displayed in a horizontal row with topic previews.

### Topic Selector
Beautiful modal with 8 colorful topic cards to choose from.

### Activity Panel
Detailed view of the selected day with all activities listed.

## Customization

### Adding New Topics
Edit `lib/types.ts` to add new topic IDs and `lib/activities.ts` to add activities.

### Changing Colors
Modify the color palette in `tailwind.config.ts` and `app/globals.css`.

### Adding Activities
Add new activities to the `activitiesByTopic` object in `lib/activities.ts`.

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- Built with love for little learners
- Designed with kid-friendly UX principles
- Activities curated for ages 4-6 development
