CREATE DATABASE IF NOT EXISTS Iznajmljivanje_Prostora;
USE Iznajmljivanje_Prostora;

CREATE TABLE IF NOT EXISTS Korisnik (
    ID_Korisnika INT AUTO_INCREMENT PRIMARY KEY,
    ime VARCHAR(45) NOT NULL,
    prezime VARCHAR(45) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    telefon VARCHAR(45),
    tip_korisnika ENUM('korisnik','administrator') NOT NULL
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS Kategorija_prostora (
    ID_Kategorije INT AUTO_INCREMENT PRIMARY KEY,
    naziv VARCHAR(100) NOT NULL
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS Prostor (
    ID_Prostora INT AUTO_INCREMENT PRIMARY KEY,
    naziv VARCHAR(45) NOT NULL,
    kapacitet INT NOT NULL,
    osnovna_cena DECIMAL(10,2) NOT NULL,
    ID_Kategorije INT NOT NULL,
    FOREIGN KEY (ID_Kategorije)
        REFERENCES Kategorija_prostora(ID_Kategorije)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS Usluga (
    ID_Usluge INT AUTO_INCREMENT PRIMARY KEY,
    naziv VARCHAR(45) NOT NULL,
    cena DECIMAL(10,2) NOT NULL
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS Prostor_Usluga (
    ID_Prostora INT NOT NULL,
    ID_Usluge INT NOT NULL,
    PRIMARY KEY (ID_Prostora, ID_Usluge),
    FOREIGN KEY (ID_Prostora)
        REFERENCES Prostor(ID_Prostora)
        ON UPDATE CASCADE
        ON DELETE CASCADE,
    FOREIGN KEY (ID_Usluge)
        REFERENCES Usluga(ID_Usluge)
        ON UPDATE CASCADE
        ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS Rezervacija (
    ID_Rezervacije INT AUTO_INCREMENT PRIMARY KEY,
    datum_od DATE NOT NULL,
    datum_do DATE NOT NULL,
    broj_osoba INT NOT NULL,
    status ENUM('aktivna','potvrdjena','otkazana','zavrsena') NOT NULL,
    ID_Korisnika INT NOT NULL,
    ID_Prostora INT NOT NULL,
    FOREIGN KEY (ID_Korisnika)
        REFERENCES Korisnik(ID_Korisnika)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,
    FOREIGN KEY (ID_Prostora)
        REFERENCES Prostor(ID_Prostora)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS Rezervacija_Usluga (
    ID_Rezervacije INT NOT NULL,
    ID_Usluge INT NOT NULL,
    PRIMARY KEY (ID_Rezervacije, ID_Usluge),
    FOREIGN KEY (ID_Rezervacije)
        REFERENCES Rezervacija(ID_Rezervacije)
        ON UPDATE CASCADE
        ON DELETE CASCADE,
    FOREIGN KEY (ID_Usluge)
        REFERENCES Usluga(ID_Usluge)
        ON UPDATE CASCADE
        ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS Obavestenje (
    ID_Obavestenja INT AUTO_INCREMENT PRIMARY KEY,
    poruka VARCHAR(255) NOT NULL,
    datum DATE NOT NULL,
    ID_Korisnika INT NOT NULL,
    FOREIGN KEY (ID_Korisnika)
        REFERENCES Korisnik(ID_Korisnika)
        ON UPDATE CASCADE
        ON DELETE CASCADE
) ENGINE=InnoDB;

-- =====================================================
-- INSERT DATA
-- =====================================================

INSERT INTO Korisnik (ime, prezime, email, telefon, tip_korisnika) VALUES
('Stefan','Milosevic','stefan.milosevic@gmail.com','064112233','korisnik'),
('Ivana','Kovacevic','ivana.kovacevic@yahoo.com','062334455','korisnik'),
('Aleksandar','Petkovic','aleksa.petkovic@outlook.com','063778899','korisnik'),
('Marija','Jevtic','marija.jevtic@gmail.com','061998877','korisnik'),
('Nikola','Stankovic','nikola.stankovic@firma.rs','060445566','administrator');

INSERT INTO Kategorija_prostora (naziv) VALUES
('Svadbene sale'),
('Konferencijski prostori'),
('Radionice i obuke'),
('Foto i video studiji'),
('Multifunkcionalne hale');

INSERT INTO Prostor (naziv, kapacitet, osnovna_cena, ID_Kategorije) VALUES
('Royal Event Center',350,650.00,1),
('Business Hub Nis',150,420.00,2),
('Creative Workshop Loft',60,180.00,3),
('Studio Frame',25,250.00,4),
('Grand Hall Arena',280,520.00,5);

INSERT INTO Usluga (naziv, cena) VALUES
('Profesionalno ozvucenje',70.00),
('HD projektor',50.00),
('Dodatne stolice',35.00),
('Scenska rasveta',40.00),
('Ketering paket',120.00);

INSERT INTO Prostor_Usluga VALUES
(1,1),(1,3),(1,5),
(2,1),(2,2),
(3,3),
(4,4),
(5,1),(5,2),(5,3);

INSERT INTO Rezervacija (datum_od, datum_do, broj_osoba, status, ID_Korisnika, ID_Prostora) VALUES
('2025-06-08','2025-06-09',220,'potvrdjena',1,1),
('2026-06-14','2026-06-14',90,'aktivna',2,2),
('2025-06-18','2025-06-18',45,'zavrsena',3,3),
('2025-06-22','2025-06-22',18,'aktivna',4,4),
('2025-06-27','2025-06-28',160,'potvrdjena',5,5);

INSERT INTO Rezervacija_Usluga VALUES
(1,1),(1,5),
(2,2),
(3,3),
(4,4),
(5,1),(5,2);

-- =====================================================
-- VIEW
-- =====================================================

CREATE OR REPLACE VIEW vw_Pregled_Rezervacija AS
SELECT
    r.ID_Rezervacije,
    CONCAT(k.ime,' ',k.prezime) AS korisnik,
    p.naziv AS prostor,
    r.datum_od,
    r.datum_do,
    r.status
FROM Rezervacija r
JOIN Korisnik k ON r.ID_Korisnika = k.ID_Korisnika
JOIN Prostor p ON r.ID_Prostora = p.ID_Prostora;

-- =====================================================
-- PROCEDURES
-- =====================================================

DROP PROCEDURE IF EXISTS Dodaj_Rezervaciju;
DELIMITER $$
CREATE PROCEDURE Dodaj_Rezervaciju (
    IN p_datum_od DATE,
    IN p_datum_do DATE,
    IN p_broj_osoba INT,
    IN p_status ENUM('aktivna','potvrdjena','otkazana','zavrsena'),
    IN p_ID_Korisnika INT,
    IN p_ID_Prostora INT
)
BEGIN
    INSERT INTO Rezervacija
    (datum_od, datum_do, broj_osoba, status, ID_Korisnika, ID_Prostora)
    VALUES
    (p_datum_od, p_datum_do, p_broj_osoba, p_status, p_ID_Korisnika, p_ID_Prostora);
END$$
DELIMITER ;

DROP PROCEDURE IF EXISTS potvrdi_i_zavrsi_rezervaciju;
DELIMITER $$
CREATE PROCEDURE potvrdi_i_zavrsi_rezervaciju(IN p_ID_Rezervacije INT)
BEGIN
    DECLARE v_datum_do DATE;
    SELECT datum_do INTO v_datum_do
    FROM Rezervacija
    WHERE ID_Rezervacije = p_ID_Rezervacije;

    IF v_datum_do < CURDATE() THEN
        UPDATE Rezervacija
        SET status = 'zavrsena'
        WHERE ID_Rezervacije = p_ID_Rezervacije;
    ELSE
        UPDATE Rezervacija
        SET status = 'potvrdjena'
        WHERE ID_Rezervacije = p_ID_Rezervacije;
    END IF;
END$$
DELIMITER ;

DROP PROCEDURE IF EXISTS Otkazi_Rezervaciju;
DELIMITER $$
CREATE PROCEDURE Otkazi_Rezervaciju(
    IN p_ID_Rezervacije INT
)
BEGIN
    UPDATE Rezervacija
    SET status = 'otkazana'
    WHERE ID_Rezervacije = p_ID_Rezervacije;
END$$
DELIMITER ;

-- =====================================================
-- FUNCTIONS
-- =====================================================

DROP FUNCTION IF EXISTS Izracunaj_Ukupnu_Cenu;
DELIMITER $$
CREATE FUNCTION Izracunaj_Ukupnu_Cenu(p_ID_Rezervacije INT)
RETURNS DECIMAL(10,2)
DETERMINISTIC
BEGIN
    DECLARE osnovna DECIMAL(10,2);
    DECLARE dodatna DECIMAL(10,2);

    SELECT p.osnovna_cena INTO osnovna
    FROM Rezervacija r
    JOIN Prostor p ON r.ID_Prostora = p.ID_Prostora
    WHERE r.ID_Rezervacije = p_ID_Rezervacije;

    SELECT IFNULL(SUM(u.cena),0) INTO dodatna
    FROM Rezervacija_Usluga ru
    JOIN Usluga u ON ru.ID_Usluge = u.ID_Usluge
    WHERE ru.ID_Rezervacije = p_ID_Rezervacije;

    RETURN osnovna + dodatna;
END$$
DELIMITER ;

DROP FUNCTION IF EXISTS Prostor_Dostupan;
DELIMITER $$
CREATE FUNCTION Prostor_Dostupan(
    p_ID_Prostora INT,
    p_od DATE,
    p_do DATE
)
RETURNS BOOLEAN
DETERMINISTIC
BEGIN
    DECLARE br INT;
    SELECT COUNT(*) INTO br
    FROM Rezervacija
    WHERE ID_Prostora = p_ID_Prostora
      AND status IN ('aktivna','potvrdjena')
      AND p_od <= datum_do
      AND p_do >= datum_od;
    RETURN br = 0;
END$$
DELIMITER ;

-- =====================================================
-- TRIGGERS
-- =====================================================

DROP TRIGGER IF EXISTS Provera_Dostupnosti_Prostora;
DELIMITER $$
CREATE TRIGGER Provera_Dostupnosti_Prostora
BEFORE INSERT ON Rezervacija
FOR EACH ROW
BEGIN
    IF EXISTS (
        SELECT 1
        FROM Rezervacija
        WHERE ID_Prostora = NEW.ID_Prostora
          AND status IN ('aktivna','potvrdjena')
          AND NEW.datum_od <= datum_do
          AND NEW.datum_do >= datum_od
    ) THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Prostor je vec rezervisan u izabranom periodu';
    END IF;
END$$
DELIMITER ;

DROP TRIGGER IF EXISTS trg_after_insert_rezervacija;
DELIMITER $$
CREATE TRIGGER trg_after_insert_rezervacija
AFTER INSERT ON Rezervacija
FOR EACH ROW
BEGIN
    INSERT INTO Obavestenje (poruka, datum, ID_Korisnika)
    VALUES (
        CONCAT(
            'Rezervacija #', NEW.ID_Rezervacije,
            ' je uspesno kreirana za period ',
            NEW.datum_od, ' - ', NEW.datum_do,
            '. Trenutni status: ', NEW.status
        ),
        CURDATE(),
        NEW.ID_Korisnika
    );
END$$
DELIMITER ;

DROP TRIGGER IF EXISTS trg_promena_statusa_rezervacije;
DELIMITER $$
CREATE TRIGGER trg_promena_statusa_rezervacije
AFTER UPDATE ON Rezervacija
FOR EACH ROW
BEGIN
    IF OLD.status <> NEW.status THEN
        IF NEW.status = 'potvrdjena' THEN
            INSERT INTO Obavestenje (poruka, datum, ID_Korisnika)
            VALUES ('Vasa rezervacija je potvrdjena.', CURDATE(), NEW.ID_Korisnika);
        ELSEIF NEW.status = 'otkazana' THEN
            INSERT INTO Obavestenje (poruka, datum, ID_Korisnika)
            VALUES ('Vasa rezervacija je otkazana.', CURDATE(), NEW.ID_Korisnika);
        ELSEIF NEW.status = 'zavrsena' THEN
            INSERT INTO Obavestenje (poruka, datum, ID_Korisnika)
            VALUES ('Vasa rezervacija je zavrsena. Hvala na poverenju.', CURDATE(), NEW.ID_Korisnika);
        END IF;
    END IF;
END$$
DELIMITER ;
