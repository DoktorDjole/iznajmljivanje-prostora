const { pool } = require('../db');

class KategorijaProstora {
    // Prikaz svih kategorija
    static async getAll() {
        const [rows] = await pool.query('SELECT * FROM Kategorija_prostora ORDER BY ID_Kategorije');
        return rows;
    }

    // Prikaz kategorije po ID-u
    static async getById(id) {
        const [rows] = await pool.query('SELECT * FROM Kategorija_prostora WHERE ID_Kategorije = ?', [id]);
        return rows[0];
    }

    // Dodavanje nove kategorije
    static async create(data) {
        const { naziv } = data;
        const [result] = await pool.query(
            'INSERT INTO Kategorija_prostora (naziv) VALUES (?)',
            [naziv]
        );
        return { ID_Kategorije: result.insertId, naziv };
    }

    // Azuriranje kategorije
    static async update(id, data) {
        const { naziv } = data;
        await pool.query(
            'UPDATE Kategorija_prostora SET naziv = ? WHERE ID_Kategorije = ?',
            [naziv, id]
        );
        return { ID_Kategorije: id, naziv };
    }

    // Brisanje kategorije
    static async delete(id) {
        const [result] = await pool.query('DELETE FROM Kategorija_prostora WHERE ID_Kategorije = ?', [id]);
        return result.affectedRows > 0;
    }
}

module.exports = KategorijaProstora;
