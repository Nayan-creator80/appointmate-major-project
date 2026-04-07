const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');

const app = express();
const PORT = process.env.PORT || 5000;

// Supabase Connection
console.log('Connecting to Supabase at:', process.env.SUPABASE_URL);
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error("Missing SUPABASE credentials in .env");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const router = express.Router();

// Basic health check
router.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'AppointMate API is running with Supabase' });
});

// Get all appointments
router.get('/appointments', async (req, res) => {
  const { data, error } = await supabase
    .from('appointments')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    return res.status(500).json({ error: error.message });
  }
  res.json(data);
});

// Create new appointment
router.post('/appointments', async (req, res) => {
  const { name, email, phone, service, date, time } = req.body;

  const { data, error } = await supabase
    .from('appointments')
    .insert([
      { name, email, phone, service, date, time, status: 'Pending' }
    ])
    .select();

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  res.status(201).json(data[0]);
});

// Get all leads (using appointments table for now based on schema design)
router.get('/leads', async (req, res) => {
  const { data, error } = await supabase
    .from('appointments')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    return res.status(500).json({ error: error.message });
  }
  res.json(data);
});

// Admin Login Route
router.post('/admin/login', (req, res) => {
  const { username, password } = req.body;
  // Hardcoded credentials for project demo purposes
  if (username === 'creator' && password === '25Bcs80040') {
    // In a production app, we would issue a real JWT here
    res.json({ token: 'appointmate-secure-token-xyz789' });
  } else {
    res.status(401).json({ error: 'Invalid credentials. Please try again.' });
  }
});

// Update appointment status
router.patch('/appointments/:id', async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const { data, error } = await supabase
    .from('appointments')
    .update({ status })
    .eq('id', id)
    .select();

  if (error) {
    return res.status(500).json({ error: error.message });
  }
  res.json(data[0]);
});

// Delete appointment
router.delete('/appointments/:id', async (req, res) => {
  const { id } = req.params;

  const { error } = await supabase
    .from('appointments')
    .delete()
    .eq('id', id);

  if (error) {
    return res.status(500).json({ error: error.message });
  }
  res.json({ message: 'Deleted successfully' });
});

// Mount router on both base and /api to resolve Vercel routing differences
app.use('/api', router);
app.use('/', router);

// Server Config for Vercel or Local
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

// Export the Express API for Vercel Serverless
module.exports = app;
