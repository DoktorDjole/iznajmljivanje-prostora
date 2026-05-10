const express = require('express');
const router = express.Router();
const Korisnik = require('../models/Korisnik');

// GET - Prikaz svih korisnika
router.get('/', async (req, res) => {
    try {
        const korisnici = await Korisnik.getAll();
        res.json(korisnici);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET - Prikaz korisnika po ID-u
router.get('/:id', async (req, res) => {
    try {
        const korisnik = await Korisnik.getById(req.params.id);
        if (!korisnik) return res.status(404).json({ error: 'Korisnik nije pronadjen' });
        res.json(korisnik);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// POST - Dodavanje novog korisnika
router.post('/', async (req, res) => {
    try {
        const korisnik = await Korisnik.create(req.body);
        res.status(201).json(korisnik);
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ error: 'Email adresa je vec zauzeta' });
        }
        res.status(500).json({ error: error.message });
    }
});

// PUT - Azuriranje korisnika
router.put('/:id', async (req, res) => {
    try {
        const korisnik = await Korisnik.update(req.params.id, req.body);
        res.json(korisnik);
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ error: 'Email adresa je vec zauzeta' });
        }
        res.status(500).json({ error: error.message });
    }
});

// DELETE - Brisanje korisnika
router.delete('/:id', async (req, res) => {
    try {
        const deleted = await Korisnik.delete(req.params.id);
        if (!deleted) return res.status(404).json({ error: 'Korisnik nije pronadjen' });
        res.json({ message: 'Korisnik uspesno obrisan' });
    } catch (error) {
        if (error.code === 'ER_ROW_IS_REFERENCED_2') {
            return res.status(400).json({ error: 'Korisnik ima aktivne rezervacije i ne moze biti obrisan' });
        }
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
