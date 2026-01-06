# RUNZ - I Got Next

A basketball pickup queue management app that eliminates arguments and cutting in line. Just tap and play.

## About

RUNZ is a mobile-first web application designed for basketball players to manage pickup game queues at gyms. Players can join queues, form teams, and track their games - all while building their profile with stats, badges, and achievements.

## Features

- **Gym & Court Selection**: Choose from PAC and CIF gyms with multiple courts
- **Queue Management**: Join queues, form teams, and claim your spot
- **Team Building**: Lock teams, accept join requests, and manage your squad
- **Game Management**: End games when you lose, automatically advancing the queue
- **Player Profiles**: Track stats, win streaks, badges, and achievements (NBA 2K inspired)
- **Teammate Ratings**: Get rated by teammates to unlock badges and improve your profile
- **Authentication**: Secure login and signup with Supabase

## Tech Stack

- **Frontend**: React + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: shadcn-ui
- **Authentication**: Supabase
- **Routing**: React Router
- **State Management**: React Query

## Getting Started

### Prerequisites

- Node.js and npm installed ([download here](https://nodejs.org/))

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Runz
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   - Create a `.env` file in the root directory
   - Add your Supabase credentials:
     ```env
     VITE_SUPABASE_URL=your_supabase_project_url
     VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
     ```
   - See `SUPABASE_SETUP.md` for detailed setup instructions

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   - Navigate to `http://localhost:8080`
   - Sign up or log in to start using the app

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/     # Reusable UI components
├── pages/          # Page components
├── hooks/          # Custom React hooks
├── contexts/       # React contexts (Auth, etc.)
├── lib/            # Utility functions and configs
└── types/          # TypeScript type definitions
```

## Gym Structure

- **PAC**: 2 main courts + 4 side courts
- **CIF**: 3 gyms (numbered 1-3)

## Mobile App (PWA)

The app is configured as a Progressive Web App (PWA) and can be installed on iOS and Android devices. See `PWA_SETUP.md` for instructions on testing and deploying.

## Contributing

This is a personal project, but suggestions and feedback are welcome!

## License

Private project - All rights reserved
