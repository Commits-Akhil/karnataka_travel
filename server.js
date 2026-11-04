
const express = require('express');
const cors = require('cors');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');

const app = express();
const port = process.env.PORT || 3000;

// Supabase configuration
const supabaseUrl = 'https://mshkycsssykmakotzdaa.supabase.co';
const supabaseKey = 'YOUR_SUPABASE_ANON_KEY';

const supabase = createClient(supabaseUrl, supabaseKey);

// Middleware
app.use(cors());
app.use(express.json());

// Automatically serve frontend HTML, CSS, JS, images
app.use(express.static(__dirname));

// API: Destinations
app.get('/destinations', async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('destinations')
            .select('*');

        if (error) {
            console.error(error);
            return res.status(500).json({ error: 'Failed to fetch destinations' });
        }

        res.status(200).json(data);
    } catch (err) {
        res.status(500).json({ error: 'Internal server error' });
    }
});

// API: Hotels
app.get('/hotels', async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('hotels')
            .select('*');

        if (error) {
            console.error(error);
            return res.status(500).json({ error: 'Failed to fetch hotels' });
        }

        res.status(200).json(data);
    } catch (err) {
        res.status(500).json({ error: 'Internal server error' });
    }
});

// API: Upcoming events
app.get('/events', async (req, res) => {
    try {
        const today = new Date().toISOString().split('T')[0];

        const { data, error } = await supabase
            .from('events')
            .select('*')
            .gte('date', today);

        if (error) {
            console.error(error);
            return res.status(500).json({ error: 'Failed to fetch events' });
        }

        res.status(200).json(data);
    } catch (err) {
        res.status(500).json({ error: 'Internal server error' });
    }
});

// API: Hotel bookings
app.post('/bookings', async (req, res) => {
    const {
        customer_name,
        customer_email,
        customer_phone,
        booking_type,
        reference_id,
        booking_date
    } = req.body;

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
            console.error(error);
            return res.status(500).json({ error: 'Failed to create booking' });
        }

        res.status(201).json(data[0]);
    } catch (err) {
        res.status(500).json({ error: 'Internal server error' });
    }
});

// API: Event registrations
app.post('/events', async (req, res) => {
    const newRegistration = req.body;

    try {
        const { data, error } = await supabase
            .from('event_registrations')
            .insert([newRegistration])
            .select();

        if (error) {
            console.error(error);
            return res.status(500).json({ error: 'Failed to create event registration' });
        }

        res.status(201).json(data[0]);
    } catch (err) {
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Start server
app.listen(port, '0.0.0.0', () => {
    console.log(`Server running at http://0.0.0.0:${port}`);
});
