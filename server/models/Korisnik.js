const { pool } = require('../db');

class Korisnik {
    // Prikaz svih korisnika
    static async getAll() {
        const [rows] = await pool.query('SELECT * FROM Korisnik ORDER BY ID_Korisnika');
        return rows;
    }

    // Prikaz korisnika po ID-u
    static async getById(id) {
        const [rows] = await pool.query('SELECT * FROM Korisnik WHERE ID_Korisnika = ?', [id]);
        return rows[0];
    }

    // Dodavanje novog korisnika
    static async create(data) {
        const { ime, prezime, email, telefon, tip_korisnika } = data;
        const [result] = await pool.query(
            'INSERT INTO Korisnik (ime, prezime, email, telefon, tip_korisnika) VALUES (?, ?, ?, ?, ?)',
            [ime, prezime, email, telefon, tip_korisnika]
        );
        return { ID_Korisnika: result.insertId, ...data };
    }

    // Azuriranje korisnika
    static async update(id, data) {
        const { ime, prezime, email, telefon, tip_korisnika } = data;
        await pool.query(
            'UPDATE Korisnik SET ime = ?, prezime = ?, email = ?, telefon = ?, tip_korisnika = ? WHERE ID_Korisnika = ?',
            [ime, prezime, email, telefon, tip_korisnika, id]
        );
        return { ID_Korisnika: id, ...data };
    }

    // Brisanje korisnika
    static async delete(id) {
        const [result] = await pool.query('DELETE FROM Korisnik WHERE ID_Korisnika = ?', [id]);
        return result.affectedRows > 0;
    }
}

module.exports = Korisnik;
