# 🏆 Sports Leagues

A Vue 3 app for browsing and filtering sports leagues, built with Pinia for state management and a TTL-based API cache.

---

## Project Structure

The folder and file structure was scaffolded using a ChatGPT prompt. The project follows a standard Vue 3 architecture with dedicated folders for components, views, store, composables, and API utilities.

---

## Tech Stack

- [Vue 3](https://vuejs.org/)
- [Pinia](https://pinia.vuejs.org/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [TheSportsDB API](https://www.thesportsdb.com/)

---

## Getting Started

### Prerequisites

- Node.js >= 18
- npm or yarn

### Installation

```bash
git clone https://github.com/llvllohd/sports-leagues.git
cd sports-leagues
npm install
```

### Environment Variables

Create a `.env` file in the root of the project:

```env
VITE_APP_NAME=Sports Leagues
VITE_APP_CACHE_TTL=300000
VITE_APP_API_URL=https://www.thesportsdb.com/api/v1/json/3
```

| Variable | Description |
|---|---|
| `VITE_APP_NAME` | Display name of the application |
| `VITE_APP_CACHE_TTL` | Cache duration in milliseconds (default: 5 mins) |
| `VITE_APP_API_URL` | Base URL for TheSportsDB API |

### Deployment

The app is deployed on Vercel and accessible at:
**https://sports-leagues-phi.vercel.app/**

---

### Running the App

```bash
# Development
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```
