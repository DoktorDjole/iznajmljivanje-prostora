const { pool } = require('../db');

class Usluga {
    // Prikaz svih usluga
    static async getAll() {
        const [rows] = await pool.query('SELECT * FROM Usluga ORDER BY ID_Usluge');
        return rows;
    }

    // Prikaz usluge po ID-u
    static async getById(id) {
        const [rows] = await pool.query('SELECT * FROM Usluga WHERE ID_Usluge = ?', [id]);
        return rows[0];
    }

    // Dodavanje nove usluge
    static async create(data) {
        const { naziv, cena } = data;
        const [result] = await pool.query(
            'INSERT INTO Usluga (naziv, cena) VALUES (?, ?)',
            [naziv, cena]
        );
        return { ID_Usluge: result.insertId, naziv, cena };
    }

    // Azuriranje usluge
    static async update(id, data) {
        const { naziv, cena } = data;
        await pool.query(
            'UPDATE Usluga SET naziv = ?, cena = ? WHERE ID_Usluge = ?',
            [naziv, cena, id]
        );
        return { ID_Usluge: id, naziv, cena };
    }

    // Brisanje usluge
    static async delete(id) {
        const [result] = await pool.query('DELETE FROM Usluga WHERE ID_Usluge = ?', [id]);
        return result.affectedRows > 0;
    }

    // Prikaz usluga za odredjeni prostor
    static async getByProstor(idProstora) {
        const [rows] = await pool.query(`
            SELECT u.*
            FROM Usluga u
            JOIN Prostor_Usluga pu ON u.ID_Usluge = pu.ID_Usluge
            WHERE pu.ID_Prostora = ?
        `, [idProstora]);
        return rows;
    }
}

module.exports = Usluga;
