const express = require('express');
const router = express.Router();
const KategorijaProstora = require('../models/KategorijaProstora');

// GET - Prikaz svih kategorija
router.get('/', async (req, res) => {
    try {
        const kategorije = await KategorijaProstora.getAll();
        res.json(kategorije);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET - Prikaz kategorije po ID-u
router.get('/:id', async (req, res) => {
    try {
        const kategorija = await KategorijaProstora.getById(req.params.id);
        if (!kategorija) return res.status(404).json({ error: 'Kategorija nije pronadjena' });
        res.json(kategorija);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// POST - Dodavanje nove kategorije
router.post('/', async (req, res) => {
    try {
        const kategorija = await KategorijaProstora.create(req.body);
        res.status(201).json(kategorija);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// PUT - Azuriranje kategorije
router.put('/:id', async (req, res) => {
    try {
        const kategorija = await KategorijaProstora.update(req.params.id, req.body);
        res.json(kategorija);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// DELETE - Brisanje kategorije
router.delete('/:id', async (req, res) => {
    try {
        const deleted = await KategorijaProstora.delete(req.params.id);
        if (!deleted) return res.status(404).json({ error: 'Kategorija nije pronadjena' });
        res.json({ message: 'Kategorija uspesno obrisana' });
    } catch (error) {
        if (error.code === 'ER_ROW_IS_REFERENCED_2') {
            return res.status(400).json({ error: 'Kategorija se koristi u prostorima i ne moze biti obrisana' });
        }
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
