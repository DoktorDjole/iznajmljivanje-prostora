const { pool } = require('../db');

class Rezervacija {
    // Prikaz svih rezervacija sa korisnikom i prostorom
    static async getAll() {
        const [rows] = await pool.query(`
            SELECT r.*, 
                   CONCAT(k.ime, ' ', k.prezime) AS korisnik_ime,
                   k.email AS korisnik_email,
                   p.naziv AS prostor_naziv
            FROM Rezervacija r
            JOIN Korisnik k ON r.ID_Korisnika = k.ID_Korisnika
            JOIN Prostor p ON r.ID_Prostora = p.ID_Prostora
            ORDER BY r.ID_Rezervacije
        `);
        return rows;
    }

    // Prikaz rezervacije po ID-u
    static async getById(id) {
        const [rows] = await pool.query(`
            SELECT r.*, 
                   CONCAT(k.ime, ' ', k.prezime) AS korisnik_ime,
                   p.naziv AS prostor_naziv
            FROM Rezervacija r
            JOIN Korisnik k ON r.ID_Korisnika = k.ID_Korisnika
            JOIN Prostor p ON r.ID_Prostora = p.ID_Prostora
            WHERE r.ID_Rezervacije = ?
        `, [id]);
        return rows[0];
    }

    // Dodavanje nove rezervacije koristeci proceduru
    static async create(data) {
        const { datum_od, datum_do, broj_osoba, status, ID_Korisnika, ID_Prostora } = data;
        await pool.query(
            'CALL Dodaj_Rezervaciju(?, ?, ?, ?, ?, ?)',
            [datum_od, datum_do, broj_osoba, status || 'aktivna', ID_Korisnika, ID_Prostora]
        );
        // Vrati poslednji unet ID
        const [rows] = await pool.query('SELECT LAST_INSERT_ID() AS id');
        return { ID_Rezervacije: rows[0].id, ...data };
    }

    // Azuriranje rezervacije
    static async update(id, data) {
        const { datum_od, datum_do, broj_osoba, status, ID_Korisnika, ID_Prostora } = data;
        await pool.query(
            `UPDATE Rezervacija SET datum_od = ?, datum_do = ?, broj_osoba = ?, 
             status = ?, ID_Korisnika = ?, ID_Prostora = ? WHERE ID_Rezervacije = ?`,
            [datum_od, datum_do, broj_osoba, status, ID_Korisnika, ID_Prostora, id]
        );
        return { ID_Rezervacije: id, ...data };
    }

    // Brisanje rezervacije
    static async delete(id) {
        const [result] = await pool.query('DELETE FROM Rezervacija WHERE ID_Rezervacije = ?', [id]);
        return result.affectedRows > 0;
    }

    // Prikaz rezervacija po korisniku
    static async getByKorisnik(idKorisnika) {
        const [rows] = await pool.query(`
            SELECT r.*, p.naziv AS prostor_naziv
            FROM Rezervacija r
            JOIN Prostor p ON r.ID_Prostora = p.ID_Prostora
            WHERE r.ID_Korisnika = ?
        `, [idKorisnika]);
        return rows;
    }

    // Potvrda/zavrsavanje rezervacije koristeci proceduru
    static async potvrdiIZavrsi(id) {
        await pool.query('CALL potvrdi_i_zavrsi_rezervaciju(?)', [id]);
        return await Rezervacija.getById(id);
    }

    // Otkazivanje rezervacije koristeci proceduru
    static async otkazi(id) {
        await pool.query('CALL Otkazi_Rezervaciju(?)', [id]);
        return await Rezervacija.getById(id);
    }

    // Izracunavanje ukupne cene koristeci funkciju
    static async izracunajCenu(id) {
        const [rows] = await pool.query(
            'SELECT Izracunaj_Ukupnu_Cenu(?) AS ukupna_cena',
            [id]
        );
        return rows[0].ukupna_cena;
    }

    // Pregled rezervacija (VIEW)
    static async getPregled() {
        const [rows] = await pool.query('SELECT * FROM vw_Pregled_Rezervacija');
        return rows;
    }

    // Aktivne rezervacije
    static async getAktivne() {
        const [rows] = await pool.query(`
            SELECT * FROM Rezervacija WHERE status = 'aktivna'
        `);
        return rows;
    }

    // Broj rezervacija po statusu
    static async getBrojPoStatusu() {
        const [rows] = await pool.query(`
            SELECT status, COUNT(*) AS broj_rezervacija
            FROM Rezervacija
            GROUP BY status
        `);
        return rows;
    }

    // Prikaz usluga za rezervaciju
    static async getUsluge(idRezervacije) {
        const [rows] = await pool.query(`
            SELECT u.*
            FROM Usluga u
            JOIN Rezervacija_Usluga ru ON u.ID_Usluge = ru.ID_Usluge
            WHERE ru.ID_Rezervacije = ?
        `, [idRezervacije]);
        return rows;
    }

    // Dodavanje usluge za rezervaciju
    static async addUsluga(idRezervacije, idUsluge) {
        await pool.query(
            'INSERT INTO Rezervacija_Usluga (ID_Rezervacije, ID_Usluge) VALUES (?, ?)',
            [idRezervacije, idUsluge]
        );
        return true;
    }

    // Uklanjanje usluge sa rezervacije
    static async removeUsluga(idRezervacije, idUsluge) {
        await pool.query(
            'DELETE FROM Rezervacija_Usluga WHERE ID_Rezervacije = ? AND ID_Usluge = ?',
            [idRezervacije, idUsluge]
        );
        return true;
    }
}

module.exports = Rezervacija;
