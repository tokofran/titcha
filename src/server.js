import express from 'express';
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(express.json());

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

// Endpoint pour ajouter un utilisateur
app.post('/api/users', async (req, res) => {
  const { data, error } = await supabase
    .from('users')
    .insert([req.body])
    .select();
  if (error) return res.status(400).send(error);
  res.status(201).send(data);
});

// Endpoint pour récupérer tous les utilisateurs
app.get('/api/users', async (req, res) => {
  const { data, error } = await supabase.from('users').select('*');
  if (error) return res.status(400).send(error);
  res.send(data);
});

// Endpoint pour ajouter un cours
app.post('/api/courses', async (req, res) => {
  const { data, error } = await supabase
    .from('courses')
    .insert([req.body])
    .select();
  if (error) return res.status(400).send(error);
  res.status(201).send(data);
});

// Endpoint pour récupérer tous les cours
app.get('/api/courses', async (req, res) => {
  const { data, error } = await supabase.from('courses').select('*');
  if (error) return res.status(400).send(error);
  res.send(data);
});

// Endpoint pour ajouter une réservation
app.post('/api/bookings', async (req, res) => {
  const { data, error } = await supabase
    .from('bookings')
    .insert([req.body])
    .select();
  if (error) return res.status(400).send(error);
  res.status(201).send(data);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));