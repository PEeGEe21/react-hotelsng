# React HotelsNG Clone

## Student Name
Udeh Praise

## Setup Steps
1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open the local URL shown in your terminal (usually `http://localhost:5173`).

## Components Created
- `Navbar` (`src/components/Layout/Navbar.jsx`)
- `Hero` (`src/components/Hero.jsx`)
- `Suggested` (`src/components/Suggested.jsx`)
- `TopDeals` (`src/components/TopDeals.jsx`)
- `PopularCities` (`src/components/PopularCities.jsx`)
- `AllCities` (`src/components/AllCities.jsx`)
- `SpecialDeals` (`src/components/SpecialDeals.jsx`)
- `FeaturedIn` (`src/components/FeaturedIn.jsx`)
- `BookingCta` (`src/components/BookingCta.jsx`)
- `UnlockDeals` (`src/components/UnlockDeals.jsx`)
- `GetApp` (`src/components/GetApp.jsx`)
- `Footer` (`src/components/Layout/Footer.jsx`)
- `Divider` (`src/components/ui/Divider.jsx`)

## Known Limitations
- The app currently uses static local data (`src/lib/citiesData.js`) and is not connected to a live backend/API.
- Search, booking, and filtering actions are mainly UI-level and do not persist data.
- Some sections are created but not currently rendered in `App.jsx` (`UnlockDeals`, `GetApp`, and `Footer` are commented out).
- Several city entries reuse the same image placeholder, so visual variety is limited until dedicated images are added.
