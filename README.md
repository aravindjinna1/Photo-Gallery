# Photo Gallery — Celebrare Frontend Intern Assignment

A React + Vite + Tailwind CSS photo gallery built to spec.

## Features

- Fetches 30 photos from Picsum Photos API
- Loading spinner while fetching, error message if fetch fails
- Responsive grid — 4 columns desktop / 2 tablet / 1 mobile
- Real-time author search (filters already-fetched data, no API calls)
- Favourites managed with useReducer, persisted to localStorage
- Fetch logic in custom useFetchPhotos hook
- useCallback on handlers, useMemo on filtered list

## Stack

React + Vite + Tailwind CSS. No component libraries.

## Run

```bash
npm install
npm run dev
```
