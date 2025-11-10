# Sleep Tracker Application

A full-stack sleep tracking application built with PostgreSQL, Prisma ORM, Express, and React with Tailwind CSS.

## Features

- 📊 Log daily sleep (start time, end time, duration, quality rating)
- 📈 View statistics (average sleep, best/worst sleep days)
- 📉 Visualize weekly/monthly patterns with interactive charts
- 💡 Get personalized feedback based on sleep patterns
- 🗑️ Delete sleep logs

## Tech Stack

- **Backend:** Node.js + Express
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Frontend:** React + Vite
- **Styling:** Tailwind CSS
- **Charts:** Recharts

## Prerequisites

- Node.js (v18 or higher)
- PostgreSQL (v14 or higher)
- npm

## Setup Instructions

### 1. Install Dependencies

```bash
# Install root dependencies
npm install

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Database Setup

1. Create a PostgreSQL database:
```bash
createdb sleep_tracker
```

2. Configure database connection:
```bash
cd backend
cp .env.example .env
```

3. Edit `backend/.env` and update the `DATABASE_URL`:
```
DATABASE_URL="postgresql://username:password@localhost:5432/sleep_tracker?schema=public"
```

Replace `username` and `password` with your PostgreSQL credentials.

### 3. Run Prisma Migrations

```bash
cd backend
npx prisma migrate dev --name init
npx prisma generate
```

This will:
- Create the database tables (User and SleepLog)
- Generate the Prisma Client

### 4. (Optional) Seed Sample Data

You can use Prisma Studio to add sample data:
```bash
cd backend
npx prisma studio
```

Or create a user and sleep logs directly in the database.

### 5. Start the Application

**Option 1: Run both servers separately**

Terminal 1 (Backend):
```bash
cd backend
npm run dev
```

Terminal 2 (Frontend):
```bash
cd frontend
npm run dev
```

**Option 2: Run both servers concurrently**

From the root directory:
```bash
npm run dev
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001

## Database Schema

### User Model
- `id`: Primary key
- `name`: User's name
- `email`: Unique email address
- `password`: User password (for future auth)
- `sleepLogs`: Relation to SleepLog
- `createdAt`: Timestamp

### SleepLog Model
- `id`: Primary key
- `userId`: Foreign key to User
- `date`: Date of sleep
- `sleepStart`: Sleep start time
- `sleepEnd`: Sleep end time
- `duration`: Sleep duration in hours (calculated)
- `quality`: Sleep quality rating (1-10)
- `createdAt`: Timestamp

## API Endpoints

- `GET /api/health` - Health check
- `GET /api/sleep-logs?userId=1` - Get all sleep logs for a user
- `POST /api/sleep-logs` - Create a new sleep log
- `GET /api/statistics?userId=1` - Get sleep statistics
- `GET /api/chart-data?userId=1&period=week` - Get chart data (week/month)
- `DELETE /api/sleep-logs/:id` - Delete a sleep log

## Project Structure

```
dbms/
├── backend/
│   ├── prisma/
│   │   └── schema.prisma
│   ├── server.js
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── SleepLogForm.jsx
│   │   │   ├── SleepStatistics.jsx
│   │   │   ├── SleepChart.jsx
│   │   │   └── SleepLogList.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
├── package.json
└── README.md
```

## Notes

- Currently, the app uses `userId=1` by default. For production, implement proper authentication.
- The duration is automatically calculated from sleep start and end times.
- Statistics include average sleep, weekly/monthly averages, and best/worst sleep days.
- Charts visualize sleep patterns over the selected period (week/month).

## Future Enhancements

- JWT authentication
- User registration/login
- Sleep goals and reminders
- Export data functionality
- Advanced analytics and insights

