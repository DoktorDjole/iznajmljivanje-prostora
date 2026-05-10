const express = require('express');
const router = express.Router();
const Obavestenje = require('../models/Obavestenje');

// GET - Prikaz svih obavestenja
router.get('/', async (req, res) => {
    try {
        const obavestenja = await Obavestenje.getAll();
        res.json(obavestenja);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET - Prikaz obavestenja po korisniku
router.get('/korisnik/:id', async (req, res) => {
    try {
        const obavestenja = await Obavestenje.getByKorisnik(req.params.id);
        res.json(obavestenja);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// DELETE - Brisanje obavestenja
router.delete('/:id', async (req, res) => {
    try {
        const deleted = await Obavestenje.delete(req.params.id);
        if (!deleted) return res.status(404).json({ error: 'Obavestenje nije pronadjeno' });
        res.json({ message: 'Obavestenje uspesno obrisano' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
