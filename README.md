# Celebrare Photo Gallery Assignment

## Tech Stack

- React (Vite)
- TailwindCSS
- JavaScript

## Features

- Fetch photos from Picsum API
- Loading skeleton UI
- Error handling
- Real-time search filter
- Favorites using useReducer
- localStorage persistence
- Performance optimization using useMemo and useCallback
- Fully responsive grid layout

## Architecture

- Custom Hook → Data fetching logic
- Reducer → Favorites state management
- Components → UI rendering

## How to Run

Clone repository:

git clone <repo link>

Install dependencies:

npm install

Run project:

npm run dev

## Challenge Faced

Managing favorites persistence with reducer and localStorage.
Solved by using lazy initialization and syncing reducer state with localStorage.
