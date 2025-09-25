# Startup Value Simulator

A comprehensive tool for modeling cap tables across funding rounds and calculating founder exit returns.

## Project Structure

```
start-up-analyzer/
├── frontend/          # Vite + React + TypeScript frontend
├── backend/           # Express + TypeScript backend
└── README.md
```

## Features

- **Scenario Setup**: Configure founders and initial equity splits
- **Funding Rounds**: Model SAFE and priced rounds with various parameters
- **ESOP Management**: Handle employee stock option pools with pre/post-money calculations
- **Exit Simulation**: Calculate returns based on hypothetical exit valuations
- **Real-time Updates**: Instant recalculation of ownership and dilution
- **Interactive Charts**: Visualize ownership changes over time
- **Responsive Design**: Mobile-first, accessible interface

## Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Setup

1. **Clone and install dependencies:**
```bash
# Install frontend dependencies
cd frontend
npm install

# Install backend dependencies
cd ../backend
npm install
```

2. **Start development servers:**
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

3. **Access the application:**
- Frontend: http://localhost:5173
- Backend API: http://localhost:3001

## Architecture

### Frontend (Vite + React + TypeScript)
- **State Management**: Zustand for global state
- **Styling**: Tailwind CSS for responsive design
- **Charts**: Recharts for data visualization
- **Forms**: React Hook Form with Zod validation
- **Testing**: Vitest + React Testing Library

### Backend (Express + TypeScript)
- **Database**: In-memory storage with optional Supabase integration
- **Validation**: Zod schemas for API validation
- **Testing**: Jest for unit tests
- **Financial Engine**: Comprehensive cap table calculations

## Financial Engine

The core financial engine supports:

- **Priced Rounds**: Pre/post-money valuations with accurate dilution
- **SAFE Conversions**: Valuation caps and discounts
- **ESOP Calculations**: Pre-money and post-money pool adjustments
- **Secondary Sales**: Founder share sales without new issuance
- **Exit Modeling**: Stakeholder returns based on ownership percentages

## Testing

```bash
# Run frontend tests
cd frontend
npm test

# Run backend tests
cd backend
npm test

# Run financial engine tests
cd backend
npm run test:financial
```

## Deployment

### Frontend (Vercel)
```bash
cd frontend
npm run build
# Deploy to Vercel
```

### Backend (Railway/Render)
```bash
cd backend
npm run build
# Deploy to your preferred platform
```

## API Documentation

### Scenarios
- `GET /api/scenarios` - List all scenarios
- `POST /api/scenarios` - Create new scenario
- `GET /api/scenarios/:id` - Get scenario by ID
- `PUT /api/scenarios/:id` - Update scenario
- `DELETE /api/scenarios/:id` - Delete scenario

### Calculations
- `POST /api/calculate` - Calculate cap table for scenario
- `POST /api/exit-simulation` - Calculate exit returns

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## License

MIT License - see LICENSE file for details.