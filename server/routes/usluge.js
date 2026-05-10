const express = require('express');
const router = express.Router();
const Usluga = require('../models/Usluga');

// GET - Prikaz svih usluga
router.get('/', async (req, res) => {
    try {
        const usluge = await Usluga.getAll();
        res.json(usluge);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET - Prikaz usluge po ID-u
router.get('/:id', async (req, res) => {
    try {
        const usluga = await Usluga.getById(req.params.id);
        if (!usluga) return res.status(404).json({ error: 'Usluga nije pronadjena' });
        res.json(usluga);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// POST - Dodavanje nove usluge
router.post('/', async (req, res) => {
    try {
        const usluga = await Usluga.create(req.body);
        res.status(201).json(usluga);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// PUT - Azuriranje usluge
router.put('/:id', async (req, res) => {
    try {
        const usluga = await Usluga.update(req.params.id, req.body);
        res.json(usluga);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// DELETE - Brisanje usluge
router.delete('/:id', async (req, res) => {
    try {
        const deleted = await Usluga.delete(req.params.id);
        if (!deleted) return res.status(404).json({ error: 'Usluga nije pronadjena' });
        res.json({ message: 'Usluga uspesno obrisana' });
    } catch (error) {
        if (error.code === 'ER_ROW_IS_REFERENCED_2') {
            return res.status(400).json({ error: 'Usluga se koristi u rezervacijama i ne moze biti obrisana' });
        }
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
