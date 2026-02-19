# Netflix Clone Frontend

A production-ready Netflix clone built with React, Vite, TypeScript, and Tailwind CSS.
Features authentication, movie browsing using OMDB API, and a responsive dark-themed UI.

## Tech Stack

- **Framework**: React 18 + Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS (v3)
- **Routing**: React Router DOM (v6)
- **State Management**: Context API
- **API**: OMDB API (Axios)
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js (v16+)
- npm or yarn

### Installation

1.  Clone the repository:
    ```bash
    git clone <repository-url>
    cd netflixdemo
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Set up environment variables:
    Create a `.env` file in the root directory:
    ```env
    VITE_OMDB_API_KEY=919beebe
    ```

4.  Start the development server:
    ```bash
    npm run dev
    ```

### Building for Production

To create a production build:

```bash
npm run build
```

The output will be in the `dist` folder.

## Features

- **Authentication**: Sign up and Login (simulated with LocalStorage).
- **Protected Routes**: Only authenticated users can access the Home page.
- **Movie Search**: Real-time search using OMDB API with debouncing.
- **Responsive Design**: Fully responsive layout for mobile, tablet, and desktop.
- **Dark Mode**: Classic Netflix-inspired dark theme.

## Project Structure

```
src/
 ├── components/       # Reusable UI components
 ├── context/          # Global state (Auth)
 ├── pages/            # Page components (Home, Login, Signup)
 ├── routes/           # Routing configuration
 ├── services/         # API services
 ├── types/            # TypeScript definitions
 └── index.css         # Global styles & Tailwind
```
