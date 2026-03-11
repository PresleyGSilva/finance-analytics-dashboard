# Financial Analytics Dashboard

A modern, high-performance financial dashboard built to handle rendering large datasets in the browser. It features interactive charts, real-time state management, and an accessible UI component system.

## Features

- **Data Visualization**: Complex, interactive charting using `recharts`.
- **Global State Management**: Ultra-fast, minimal state management with `zustand`.
- **Responsive Layout**: Adapts seamlessly to all screen sizes without breaking visualizations.
- **Mock Data Generation**: Simulates realistic financial data (revenue vs expenses).

## Tech Stack

- React 18
- TypeScript
- Vite
- Recharts
- Zustand
- Lucide React

## Setup

1. Install modules: `npm install`
2. Start dev server: `npm run dev`
3. Build for production: `npm run build`

## Architecture

This project strictly separates state (`store.ts`) from presentation components. The charting library handles pure SVG rendering optimized by Vite's build process.
