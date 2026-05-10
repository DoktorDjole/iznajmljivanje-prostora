const express = require('express');
const router = express.Router();
const Rezervacija = require('../models/Rezervacija');

// GET - Prikaz svih rezervacija
router.get('/', async (req, res) => {
    try {
        const rezervacije = await Rezervacija.getAll();
        res.json(rezervacije);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET - Pregled rezervacija (VIEW)
router.get('/pregled', async (req, res) => {
    try {
        const data = await Rezervacija.getPregled();
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET - Broj rezervacija po statusu
router.get('/statistika', async (req, res) => {
    try {
        const data = await Rezervacija.getBrojPoStatusu();
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET - Prikaz rezervacije po ID-u
router.get('/:id', async (req, res) => {
    try {
        const rezervacija = await Rezervacija.getById(req.params.id);
        if (!rezervacija) return res.status(404).json({ error: 'Rezervacija nije pronadjena' });
        res.json(rezervacija);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET - Izracunaj ukupnu cenu rezervacije
router.get('/:id/cena', async (req, res) => {
    try {
        const ukupnaCena = await Rezervacija.izracunajCenu(req.params.id);
        res.json({ ukupna_cena: ukupnaCena });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET - Usluge za rezervaciju
router.get('/:id/usluge', async (req, res) => {
    try {
        const usluge = await Rezervacija.getUsluge(req.params.id);
        res.json(usluge);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET - Rezervacije po korisniku
router.get('/korisnik/:idKorisnika', async (req, res) => {
    try {
        const rezervacije = await Rezervacija.getByKorisnik(req.params.idKorisnika);
        res.json(rezervacije);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// POST - Dodavanje nove rezervacije
router.post('/', async (req, res) => {
    try {
        const rezervacija = await Rezervacija.create(req.body);
        res.status(201).json(rezervacija);
    } catch (error) {
        if (error.message && error.message.includes('vec rezervisan')) {
            return res.status(400).json({ error: 'Prostor je vec rezervisan u izabranom periodu' });
        }
        res.status(500).json({ error: error.message });
    }
});

// POST - Dodavanje usluge za rezervaciju
router.post('/:id/usluge', async (req, res) => {
    try {
        await Rezervacija.addUsluga(req.params.id, req.body.ID_Usluge);
        res.json({ message: 'Usluga uspesno dodana rezervaciji' });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ error: 'Usluga je vec dodana ovoj rezervaciji' });
        }
        res.status(500).json({ error: error.message });
    }
});

// PUT - Azuriranje rezervacije
router.put('/:id', async (req, res) => {
    try {
        const rezervacija = await Rezervacija.update(req.params.id, req.body);
        res.json(rezervacija);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// PUT - Potvrda/zavrsavanje rezervacije
router.put('/:id/potvrdi', async (req, res) => {
    try {
        const rezervacija = await Rezervacija.potvrdiIZavrsi(req.params.id);
        res.json(rezervacija);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// PUT - Otkazivanje rezervacije
router.put('/:id/otkazi', async (req, res) => {
    try {
        const rezervacija = await Rezervacija.otkazi(req.params.id);
        res.json(rezervacija);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// DELETE - Brisanje rezervacije
router.delete('/:id', async (req, res) => {
    try {
        const deleted = await Rezervacija.delete(req.params.id);
        if (!deleted) return res.status(404).json({ error: 'Rezervacija nije pronadjena' });
        res.json({ message: 'Rezervacija uspesno obrisana' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// DELETE - Uklanjanje usluge sa rezervacije
router.delete('/:id/usluge/:idUsluge', async (req, res) => {
    try {
        await Rezervacija.removeUsluga(req.params.id, req.params.idUsluge);
        res.json({ message: 'Usluga uspesno uklonjena sa rezervacije' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
