// server.js
// A backend server for the "Discover Dakshina Kannada" tourism portal.
// This server is built with Node.js and the Express.js framework.
// It connects to a Supabase database to handle all API requests.

// 1. Import necessary libraries
const express = require('express');
const cors = require('cors'); // Used to allow cross-origin requests from your frontend.
const { createClient } = require('@supabase/supabase-js');

// 2. Initialize the Express application
const app = express();
const port = process.env.PORT || 3000;

// 3. Configure Supabase client
// IMPORTANT: Replace these with your actual Supabase project URL and API key.
// You can find these in your Supabase dashboard under "Project Settings" -> "API".
const supabaseUrl = 'https://mshkycsssykmakotzdaa.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1zaGt5Y3Nzc3lrbWFrb3R6ZGFhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUwNzQ3NTMsImV4cCI6MjA3MDY1MDc1M30.mkww8sFt3wgEqJ8PYayvbaem6YOUPlXS6SDtCZ7ODKo';
const supabase = createClient(supabaseUrl, supabaseKey);

// 4. Configure middleware
// Use the cors middleware to allow requests from your frontend.
app.use(cors());
// Use express.json() to parse incoming JSON request bodies.
app.use(express.json());

// 5. Define API Endpoints

// GET /destinations: Fetches all destination data from the 'destinations' table.
app.get('/destinations', async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('destinations')
            .select('*');

        if (error) {
            console.error('Supabase error fetching destinations:', error);
            return res.status(500).json({ error: 'Failed to fetch destinations' });
        }

        res.status(200).json(data);
    } catch (err) {
        console.error('Server error fetching destinations:', err);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// GET /hotels: Fetches all hotel data from the 'hotels' table.
app.get('/hotels', async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('hotels')
            .select('*');

        if (error) {
            console.error('Supabase error fetching hotels:', error);
            return res.status(500).json({ error: 'Failed to fetch hotels' });
        }

        res.status(200).json(data);
    } catch (err) {
        console.error('Server error fetching hotels:', err);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// GET /events: Fetches all *upcoming* event data from the 'events' table.
// The document specifies "upcoming events," so we filter by date.
app.get('/events', async (req, res) => {
    try {
        const today = new Date().toISOString().split('T')[0]; // Format as YYYY-MM-DD for comparison

        const { data, error } = await supabase
            .from('events')
            .select('*')
            .gte('date', today); // gte stands for "greater than or equal to" today's date

        if (error) {
            console.error('Supabase error fetching events:', error);
            return res.status(500).json({ error: 'Failed to fetch events' });
        }

        res.status(200).json(data);
    } catch (err) {
        console.error('Server error fetching events:', err);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// POST /bookings: Inserts new hotel booking information into the 'bookings' table.
// Correct app.post endpoint for bookings
app.post('/bookings', async (req, res) => {
    // Destructure all required fields from the request body
    const { customer_name, customer_email, customer_phone, booking_type, reference_id, booking_date } = req.body;
    
    // Generate a simple unique ID for the booking
    
    try {
        const { data, error } = await supabase
            .from('bookings')
            .insert([{ 
                customer_name, 
                customer_email, 
                customer_phone, 
                booking_type, 
                reference_id, 
                booking_date 
            }])
            .select();

        if (error) {
            console.error('Supabase error inserting booking:', error);
            return res.status(500).json({ error: 'Failed to create booking' });
        }

        res.status(201).json(data[0]);
    } catch (err) {
        console.error('Server error creating booking:', err);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// POST /event-registrations: Inserts new event registration information into the 'event_registrations' table.
app.post('/events', async (req, res) => {
    const newRegistration = req.body;
    try {
        const { data, error } = await supabase
            .from('event_registrations')
            .insert([newRegistration])
            .select();

        if (error) {
            console.error('Supabase error inserting event registration:', error);
            return res.status(500).json({ error: 'Failed to create event registration' });
        }

        res.status(201).json(data[0]); // Respond with the first inserted row
    } catch (err) {
        console.error('Server error creating event registration:', err);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// 6. Start the server
app.listen(port, () => {
    console.log(`Backend server listening at http://localhost:${port}`);
});
