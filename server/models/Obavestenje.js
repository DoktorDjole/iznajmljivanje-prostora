const { pool } = require('../db');

class Obavestenje {
    // Prikaz svih obavestenja
    static async getAll() {
        const [rows] = await pool.query(`
            SELECT o.*, CONCAT(k.ime, ' ', k.prezime) AS korisnik_ime
            FROM Obavestenje o
            JOIN Korisnik k ON o.ID_Korisnika = k.ID_Korisnika
            ORDER BY o.datum DESC, o.ID_Obavestenja DESC
        `);
        return rows;
    }

    // Prikaz obavestenja po korisniku
    static async getByKorisnik(idKorisnika) {
        const [rows] = await pool.query(`
            SELECT * FROM Obavestenje 
            WHERE ID_Korisnika = ?
            ORDER BY datum DESC, ID_Obavestenja DESC
        `, [idKorisnika]);
        return rows;
    }

    // Brisanje obavestenja
    static async delete(id) {
        const [result] = await pool.query('DELETE FROM Obavestenje WHERE ID_Obavestenja = ?', [id]);
        return result.affectedRows > 0;
    }
}

module.exports = Obavestenje;
