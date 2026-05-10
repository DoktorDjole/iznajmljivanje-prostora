const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const { testConnection } = require('./db');

// Import ruta
const korisniciRoutes = require('./routes/korisnici');
const kategorijeRoutes = require('./routes/kategorije');
const prostoriRoutes = require('./routes/prostori');
const uslugeRoutes = require('./routes/usluge');
const rezervacijeRoutes = require('./routes/rezervacije');
const obavestenjaRoutes = require('./routes/obavestenja');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serviranje statickih fajlova iz public foldera
app.use(express.static(path.join(__dirname, '..', 'public')));

// API rute
app.use('/api/korisnici', korisniciRoutes);
app.use('/api/kategorije', kategorijeRoutes);
app.use('/api/prostori', prostoriRoutes);
app.use('/api/usluge', uslugeRoutes);
app.use('/api/rezervacije', rezervacijeRoutes);
app.use('/api/obavestenja', obavestenjaRoutes);

// Test endpoint za proveru konekcije
app.get('/api/test', async (req, res) => {
    const connected = await testConnection();
    res.json({
        status: connected ? 'OK' : 'ERROR',
        message: connected ? 'Konekcija sa bazom je uspesna' : 'Greska pri povezivanju sa bazom',
        database: process.env.DB_NAME,
        timestamp: new Date().toISOString()
    });
});

// Catch-all za SPA - vraca index.html
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

// Pokretanje servera
app.listen(PORT, async () => {
    console.log(`\n🚀 Server pokrenut na http://localhost:${PORT}`);
    console.log(`📂 Baza podataka: ${process.env.DB_NAME}`);
    await testConnection();
    console.log('');
});
