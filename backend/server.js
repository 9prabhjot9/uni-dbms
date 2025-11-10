import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';

dotenv.config();

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Get all sleep logs for a user (for demo, using userId=1)
app.get('/api/sleep-logs', async (req, res) => {
  try {
    const userId = parseInt(req.query.userId) || 1;
    const logs = await prisma.sleepLog.findMany({
      where: { userId },
      orderBy: { date: 'desc' },
    });
    res.json(logs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create a new sleep log
app.post('/api/sleep-logs', async (req, res) => {
  try {
    const { userId, date, sleepStart, sleepEnd, quality } = req.body;
    
    console.log('Received sleep log data:', { userId, date, sleepStart, sleepEnd, quality });
    
    // Validate required fields
    if (!date || !sleepStart || !sleepEnd) {
      return res.status(400).json({ error: 'Missing required fields: date, sleepStart, sleepEnd' });
    }

    // Calculate duration in hours
    const start = new Date(sleepStart);
    let end = new Date(sleepEnd);
    
    // Handle case where sleep spans midnight (end time is before start time)
    // This happens when someone sleeps from, e.g., 11 PM to 7 AM
    if (end <= start) {
      // Add 24 hours to end time (next day)
      end = new Date(end.getTime() + 24 * 60 * 60 * 1000);
    }
    
    const duration = (end - start) / (1000 * 60 * 60); // Convert to hours

    // Validate duration (should be between 0 and 24 hours)
    if (duration <= 0 || duration > 24) {
      return res.status(400).json({ error: `Invalid sleep duration: ${duration.toFixed(2)} hours. Duration must be between 0 and 24 hours.` });
    }

    // Validate quality (1-10)
    const qualityNum = parseInt(quality);
    if (isNaN(qualityNum) || qualityNum < 1 || qualityNum > 10) {
      return res.status(400).json({ error: 'Sleep quality must be between 1 and 10' });
    }

    const sleepLog = await prisma.sleepLog.create({
      data: {
        userId: userId || 1,
        date: new Date(date),
        sleepStart: new Date(sleepStart),
        sleepEnd: end, // Use adjusted end time
        duration: parseFloat(duration.toFixed(2)),
        quality: qualityNum,
      },
    });
    
    console.log('Sleep log created successfully:', sleepLog.id);
    res.json(sleepLog);
  } catch (error) {
    console.error('Error creating sleep log:', error);
    res.status(500).json({ 
      error: error.message,
      details: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
});

// Get statistics for a user
app.get('/api/statistics', async (req, res) => {
  try {
    const userId = parseInt(req.query.userId) || 1;
    
    // Get all logs for the user
    const logs = await prisma.sleepLog.findMany({
      where: { userId },
      orderBy: { date: 'desc' },
    });

    if (logs.length === 0) {
      return res.json({
        averageSleep: 0,
        totalLogs: 0,
        bestDay: null,
        worstDay: null,
        weeklyAverage: 0,
        monthlyAverage: 0,
      });
    }

    // Calculate average sleep
    const totalDuration = logs.reduce((sum, log) => sum + log.duration, 0);
    const averageSleep = totalDuration / logs.length;

    // Find best and worst days
    const bestDay = logs.reduce((best, log) => 
      log.duration > best.duration ? log : best
    );
    const worstDay = logs.reduce((worst, log) => 
      log.duration < worst.duration ? log : worst
    );

    // Calculate weekly average (last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const weeklyLogs = logs.filter(log => new Date(log.date) >= sevenDaysAgo);
    const weeklyAverage = weeklyLogs.length > 0
      ? weeklyLogs.reduce((sum, log) => sum + log.duration, 0) / weeklyLogs.length
      : 0;

    // Calculate monthly average (last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const monthlyLogs = logs.filter(log => new Date(log.date) >= thirtyDaysAgo);
    const monthlyAverage = monthlyLogs.length > 0
      ? monthlyLogs.reduce((sum, log) => sum + log.duration, 0) / monthlyLogs.length
      : 0;

    res.json({
      averageSleep: parseFloat(averageSleep.toFixed(2)),
      totalLogs: logs.length,
      bestDay: {
        date: bestDay.date,
        duration: bestDay.duration,
        quality: bestDay.quality,
      },
      worstDay: {
        date: worstDay.date,
        duration: worstDay.duration,
        quality: worstDay.quality,
      },
      weeklyAverage: parseFloat(weeklyAverage.toFixed(2)),
      monthlyAverage: parseFloat(monthlyAverage.toFixed(2)),
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get sleep logs grouped by week/month for charts
app.get('/api/chart-data', async (req, res) => {
  try {
    const userId = parseInt(req.query.userId) || 1;
    const period = req.query.period || 'week'; // 'week' or 'month'
    
    const logs = await prisma.sleepLog.findMany({
      where: { userId },
      orderBy: { date: 'asc' },
    });

    if (period === 'week') {
      // Last 7 days
      const sevenDaysAgo = new Date();
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
      const weeklyLogs = logs.filter(log => new Date(log.date) >= sevenDaysAgo);
      
      const chartData = weeklyLogs.map(log => ({
        date: new Date(log.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        duration: parseFloat(log.duration.toFixed(2)),
        quality: log.quality,
      }));
      
      return res.json(chartData);
    } else {
      // Last 30 days
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      const monthlyLogs = logs.filter(log => new Date(log.date) >= thirtyDaysAgo);
      
      const chartData = monthlyLogs.map(log => ({
        date: new Date(log.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        duration: parseFloat(log.duration.toFixed(2)),
        quality: log.quality,
      }));
      
      return res.json(chartData);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete a sleep log
app.delete('/api/sleep-logs/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await prisma.sleepLog.delete({
      where: { id },
    });
    res.json({ message: 'Sleep log deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

