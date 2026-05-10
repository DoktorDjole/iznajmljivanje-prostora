const express = require('express');
const router = express.Router();
const Prostor = require('../models/Prostor');

// GET - Prikaz svih prostora
router.get('/', async (req, res) => {
    try {
        const prostori = await Prostor.getAll();
        res.json(prostori);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET - Popularnost prostora
router.get('/popularnost', async (req, res) => {
    try {
        const data = await Prostor.getPopularnost();
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET - Prostori iznad prosecne cene
router.get('/iznad-proseka', async (req, res) => {
    try {
        const data = await Prostor.getAboveAverage();
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET - Prikaz prostora po ID-u
router.get('/:id', async (req, res) => {
    try {
        const prostor = await Prostor.getById(req.params.id);
        if (!prostor) return res.status(404).json({ error: 'Prostor nije pronadjen' });
        res.json(prostor);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET - Provera dostupnosti prostora
router.get('/:id/dostupnost', async (req, res) => {
    try {
        const { datum_od, datum_do } = req.query;
        if (!datum_od || !datum_do) {
            return res.status(400).json({ error: 'Potrebni su datum_od i datum_do parametri' });
        }
        const dostupan = await Prostor.checkDostupnost(req.params.id, datum_od, datum_do);
        res.json({ dostupan });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET - Usluge za prostor
router.get('/:id/usluge', async (req, res) => {
    try {
        const usluge = await Prostor.getUsluge(req.params.id);
        res.json(usluge);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// POST - Dodavanje novog prostora
router.post('/', async (req, res) => {
    try {
        const prostor = await Prostor.create(req.body);
        res.status(201).json(prostor);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// POST - Dodavanje usluge za prostor
router.post('/:id/usluge', async (req, res) => {
    try {
        await Prostor.addUsluga(req.params.id, req.body.ID_Usluge);
        res.json({ message: 'Usluga uspesno dodana prostoru' });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ error: 'Usluga je vec dodeljena ovom prostoru' });
        }
        res.status(500).json({ error: error.message });
    }
});

// PUT - Azuriranje prostora
router.put('/:id', async (req, res) => {
    try {
        const prostor = await Prostor.update(req.params.id, req.body);
        res.json(prostor);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// DELETE - Brisanje prostora
router.delete('/:id', async (req, res) => {
    try {
        const deleted = await Prostor.delete(req.params.id);
        if (!deleted) return res.status(404).json({ error: 'Prostor nije pronadjen' });
        res.json({ message: 'Prostor uspesno obrisan' });
    } catch (error) {
        if (error.code === 'ER_ROW_IS_REFERENCED_2') {
            return res.status(400).json({ error: 'Prostor ima aktivne rezervacije i ne moze biti obrisan' });
        }
        res.status(500).json({ error: error.message });
    }
});

// DELETE - Uklanjanje usluge sa prostora
router.delete('/:id/usluge/:idUsluge', async (req, res) => {
    try {
        await Prostor.removeUsluga(req.params.id, req.params.idUsluge);
        res.json({ message: 'Usluga uspesno uklonjena sa prostora' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
