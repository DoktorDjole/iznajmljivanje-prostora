const { pool } = require('../db');

class Prostor {
    // Prikaz svih prostora sa nazivom kategorije
    static async getAll() {
        const [rows] = await pool.query(`
            SELECT p.*, kp.naziv AS kategorija_naziv
            FROM Prostor p
            JOIN Kategorija_prostora kp ON p.ID_Kategorije = kp.ID_Kategorije
            ORDER BY p.ID_Prostora
        `);
        return rows;
    }

    // Prikaz prostora po ID-u
    static async getById(id) {
        const [rows] = await pool.query(`
            SELECT p.*, kp.naziv AS kategorija_naziv
            FROM Prostor p
            JOIN Kategorija_prostora kp ON p.ID_Kategorije = kp.ID_Kategorije
            WHERE p.ID_Prostora = ?
        `, [id]);
        return rows[0];
    }

    // Prikaz prostora po kategoriji
    static async getByKategorija(idKategorije) {
        const [rows] = await pool.query(`
            SELECT p.*, kp.naziv AS kategorija_naziv
            FROM Prostor p
            JOIN Kategorija_prostora kp ON p.ID_Kategorije = kp.ID_Kategorije
            WHERE p.ID_Kategorije = ?
        `, [idKategorije]);
        return rows;
    }

    // Dodavanje novog prostora
    static async create(data) {
        const { naziv, kapacitet, osnovna_cena, ID_Kategorije } = data;
        const [result] = await pool.query(
            'INSERT INTO Prostor (naziv, kapacitet, osnovna_cena, ID_Kategorije) VALUES (?, ?, ?, ?)',
            [naziv, kapacitet, osnovna_cena, ID_Kategorije]
        );
        return { ID_Prostora: result.insertId, ...data };
    }

    // Azuriranje prostora
    static async update(id, data) {
        const { naziv, kapacitet, osnovna_cena, ID_Kategorije } = data;
        await pool.query(
            'UPDATE Prostor SET naziv = ?, kapacitet = ?, osnovna_cena = ?, ID_Kategorije = ? WHERE ID_Prostora = ?',
            [naziv, kapacitet, osnovna_cena, ID_Kategorije, id]
        );
        return { ID_Prostora: id, ...data };
    }

    // Brisanje prostora
    static async delete(id) {
        const [result] = await pool.query('DELETE FROM Prostor WHERE ID_Prostora = ?', [id]);
        return result.affectedRows > 0;
    }

    // Provera dostupnosti prostora koristeci MySQL funkciju
    static async checkDostupnost(idProstora, datumOd, datumDo) {
        const [rows] = await pool.query(
            'SELECT Prostor_Dostupan(?, ?, ?) AS dostupan',
            [idProstora, datumOd, datumDo]
        );
        return rows[0].dostupan === 1;
    }

    // Prikaz usluga za prostor
    static async getUsluge(idProstora) {
        const [rows] = await pool.query(`
            SELECT u.*
            FROM Usluga u
            JOIN Prostor_Usluga pu ON u.ID_Usluge = pu.ID_Usluge
            WHERE pu.ID_Prostora = ?
        `, [idProstora]);
        return rows;
    }

    // Dodavanje usluge za prostor
    static async addUsluga(idProstora, idUsluge) {
        await pool.query(
            'INSERT INTO Prostor_Usluga (ID_Prostora, ID_Usluge) VALUES (?, ?)',
            [idProstora, idUsluge]
        );
        return true;
    }

    // Uklanjanje usluge sa prostora
    static async removeUsluga(idProstora, idUsluge) {
        await pool.query(
            'DELETE FROM Prostor_Usluga WHERE ID_Prostora = ? AND ID_Usluge = ?',
            [idProstora, idUsluge]
        );
        return true;
    }

    // Prostor sortiran po kapacitetu (opadajuce)
    static async getAllSortedByKapacitet() {
        const [rows] = await pool.query(`
            SELECT naziv, kapacitet, osnovna_cena
            FROM Prostor
            ORDER BY kapacitet DESC
        `);
        return rows;
    }

    // Prostori sa cenom vecom od prosecne
    static async getAboveAverage() {
        const [rows] = await pool.query(`
            SELECT naziv, osnovna_cena
            FROM Prostor
            WHERE osnovna_cena > (SELECT AVG(osnovna_cena) FROM Prostor)
        `);
        return rows;
    }

    // Popularnost prostora (CASE + agregat)
    static async getPopularnost() {
        const [rows] = await pool.query(`
            SELECT
                p.naziv,
                COUNT(r.ID_Rezervacije) AS broj_rezervacija,
                CASE
                    WHEN COUNT(r.ID_Rezervacije) = 0 THEN 'Nije rezervisan'
                    WHEN COUNT(r.ID_Rezervacije) = 1 THEN 'Slabo trazen'
                    ELSE 'Veoma trazen'
                END AS popularnost
            FROM Prostor p
            LEFT JOIN Rezervacija r ON p.ID_Prostora = r.ID_Prostora
            GROUP BY p.ID_Prostora, p.naziv
        `);
        return rows;
    }
}

module.exports = Prostor;
