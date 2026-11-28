# Cement Haul Management System

A responsive React and TypeScript application for managing cement transportation operations.

## Features

- Dashboard with empty-state operational KPIs and charts
- Orders, trips, fleet, drivers, customers, weighbridge, inventory, routes, POD, finance, incidents, reports, notifications, administration, and audit modules
- Centralized role permissions and status definitions
- Responsive desktop-first navigation
- Browser local-storage persistence without seed or demo records
- API integration placeholder in `src/services/api.ts`

## Setup

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Environment

Set an optional API URL in `.env`:

```env
VITE_API_BASE_URL=http://localhost:3000
```

## Project Structure

- `src/config` - organization configuration, roles, permissions, and statuses
- `src/state` - local persistence and data state definitions
- `src/services` - centralized API integration
- `src/components` - reusable layout and UI components
- `src/pages` - application module pages

The default state is empty. No customers, vehicles, trips, orders, or financial records are seeded.
