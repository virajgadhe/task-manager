# Task Manager – Phase 05 (TypeScript + React + TailwindCSS)

## Overview

A task management application built using **React** and **TypeScript** as part of Phase 05.  
The project focuses on strong typing, component-based design, responsive UI styling with TailwindCSS, and persistent state using `localStorage`.

## Features

- Add tasks with priority (Low / Medium / High)
- Mark tasks as Done / Undone
- Edit tasks inline
- Delete tasks with confirmation
- Filter tasks (Active / Done / All)
- Search tasks by name
- Light / Dark mode toggle
- Responsive UI with TailwindCSS
- Theme preference persisted using localStorage
- Sort tasks by priority (toggle-based)
- Confetti animation on task completion
- Toast notifications
- Persistent storage using localStorage

## Tech Stack

- React
- TypeScript
- Vite
- TailwindCSS
- react-confetti
- react-toastify

## Local setup

1. Install dependencies

   ```bash
   npm install
   ```

2. Run the development server

   ```bash
   npm run dev
   ```

3. To manually compile and watch TypeScript errors, run

   ```bash
   tsc --noEmit --watch
   ```
