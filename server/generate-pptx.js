const pptxgen = require('pptxgenjs');

const pptx = new pptxgen();

// ===== THEME COLORS =====
const DARK = '0F0F1A';
const DARK2 = '1A1A2E';
const CARD = '16213E';
const ACCENT = '6C63FF';
const ACCENT2 = '00D2FF';
const TEXT = 'E8E8F0';
const TEXT_MUTED = '8B8BA3';
const GREEN = '00E676';
const YELLOW = 'FFC107';
const RED = 'FF5252';
const BLUE = '448AFF';

// ===== PRESENTATION SETTINGS =====
pptx.author = 'Student';
pptx.title = 'Iznajmljivanje Prostora - Projektna Prezentacija';
pptx.subject = 'Full-Stack Web Aplikacija';
pptx.layout = 'LAYOUT_16x9';

// Helper za gradient pozadinu
function addBg(slide) {
    slide.background = { color: DARK };
    // Top accent line
    slide.addShape(pptx.ShapeType.rect, {
        x: 0, y: 0, w: '100%', h: 0.06,
        fill: { color: ACCENT }
    });
    // Bottom subtle line
    slide.addShape(pptx.ShapeType.rect, {
        x: 0, y: 7.44, w: '100%', h: 0.06,
        fill: { color: ACCENT, transparency: 70 }
    });
}

// Helper za karticu
function addCard(slide, x, y, w, h, opts = {}) {
    slide.addShape(pptx.ShapeType.roundRect, {
        x, y, w, h,
        fill: { color: opts.color || CARD },
        rectRadius: 0.15,
        shadow: { type: 'outer', blur: 8, offset: 3, color: '000000', opacity: 0.3 }
    });
}

// =====================================================
// SLIDE 1: NASLOVNA
// =====================================================
let slide = pptx.addSlide();
slide.background = { color: DARK };

// Dekorativni elementi
slide.addShape(pptx.ShapeType.ellipse, {
    x: -1, y: -1, w: 4, h: 4,
    fill: { color: ACCENT, transparency: 90 }
});
slide.addShape(pptx.ShapeType.ellipse, {
    x: 7, y: 4, w: 5, h: 5,
    fill: { color: ACCENT2, transparency: 92 }
});

// Accent bar
slide.addShape(pptx.ShapeType.rect, {
    x: 1.5, y: 2.2, w: 0.08, h: 1.8,
    fill: { color: ACCENT }
});

slide.addText('IZNAJMLJIVANJE\nPROSTORA', {
    x: 1.9, y: 2.0, w: 7, h: 2.2,
    fontSize: 42, fontFace: 'Segoe UI',
    color: TEXT, bold: true,
    lineSpacingMultiple: 1.1
});

slide.addText('Full-Stack Web Aplikacija za Upravljanje Rezervacijama', {
    x: 1.9, y: 4.2, w: 7, h: 0.6,
    fontSize: 16, fontFace: 'Segoe UI',
    color: ACCENT2
});

slide.addShape(pptx.ShapeType.rect, {
    x: 1.9, y: 5.1, w: 3, h: 0.03,
    fill: { color: ACCENT, transparency: 50 }
});

slide.addText('Node.js  •  Express  •  MySQL  •  HTML/CSS/JS', {
    x: 1.9, y: 5.3, w: 7, h: 0.4,
    fontSize: 12, fontFace: 'Segoe UI',
    color: TEXT_MUTED
});

slide.addText('Predmet: Baze podataka  |  April 2026.', {
    x: 1.9, y: 6.4, w: 7, h: 0.4,
    fontSize: 11, fontFace: 'Segoe UI',
    color: TEXT_MUTED
});

// =====================================================
// SLIDE 2: O PROJEKTU
// =====================================================
slide = pptx.addSlide();
addBg(slide);

slide.addText('O Projektu', {
    x: 0.8, y: 0.3, w: 8, h: 0.7,
    fontSize: 30, fontFace: 'Segoe UI',
    color: ACCENT, bold: true
});

slide.addShape(pptx.ShapeType.rect, {
    x: 0.8, y: 1.0, w: 2, h: 0.04,
    fill: { color: ACCENT2 }
});

// Opis kartica
addCard(slide, 0.8, 1.4, 8.4, 1.5);
slide.addText('📋  Opis aplikacije', {
    x: 1.1, y: 1.5, w: 7, h: 0.4,
    fontSize: 16, fontFace: 'Segoe UI', color: ACCENT2, bold: true
});
slide.addText(
    'Aplikacija služi za upravljanje iznajmljivanjem prostora različitih kategorija:\n' +
    'svadbene sale, konferencijski prostori, radionice, foto/video studiji i multifunkcionalne hale.\n' +
    'Omogućava korisnicima pregled, rezervaciju i praćenje statusa iznajmljivanja.',
    {
        x: 1.1, y: 1.9, w: 7.8, h: 0.9,
        fontSize: 11, fontFace: 'Segoe UI', color: TEXT, lineSpacingMultiple: 1.4
    }
);

addCard(slide, 0.8, 3.2, 4, 2.2);
slide.addText('👥  Korisnici sistema', {
    x: 1.1, y: 3.3, w: 3.5, h: 0.4,
    fontSize: 14, fontFace: 'Segoe UI', color: GREEN, bold: true
});
slide.addText(
    '• Obični korisnici — iznajmljuju\n  prostore, prave rezervacije\n\n' +
    '• Administratori — upravljaju\n  prostorima, uslugama, korisnicima',
    {
        x: 1.1, y: 3.7, w: 3.5, h: 1.5,
        fontSize: 11, fontFace: 'Segoe UI', color: TEXT, lineSpacingMultiple: 1.3
    }
);

addCard(slide, 5.2, 3.2, 4, 2.2);
slide.addText('🎯  Glavne funkcionalnosti', {
    x: 5.5, y: 3.3, w: 3.5, h: 0.4,
    fontSize: 14, fontFace: 'Segoe UI', color: YELLOW, bold: true
});
slide.addText(
    '• CRUD za korisnike, prostore, usluge\n' +
    '• Kreiranje i upravljanje rezervacijama\n' +
    '• Provera dostupnosti prostora\n' +
    '• Automatski obračun cene\n' +
    '• Sistem obaveštenja',
    {
        x: 5.5, y: 3.7, w: 3.5, h: 1.5,
        fontSize: 11, fontFace: 'Segoe UI', color: TEXT, lineSpacingMultiple: 1.3
    }
);

addCard(slide, 0.8, 5.7, 8.4, 1.2);
slide.addText('🔧  Korišćene tehnologije', {
    x: 1.1, y: 5.8, w: 3, h: 0.4,
    fontSize: 14, fontFace: 'Segoe UI', color: ACCENT, bold: true
});
slide.addText(
    'Backend: Node.js + Express      |      Baza: MySQL 8.x      |      Frontend: HTML5 + CSS3 + JavaScript      |      Server: WAMP',
    {
        x: 1.1, y: 6.2, w: 7.8, h: 0.4,
        fontSize: 11, fontFace: 'Segoe UI', color: TEXT_MUTED
    }
);

// =====================================================
// SLIDE 3: BAZA PODATAKA — TABELE
// =====================================================
slide = pptx.addSlide();
addBg(slide);

slide.addText('Baza Podataka — Struktura', {
    x: 0.8, y: 0.3, w: 8, h: 0.7,
    fontSize: 30, fontFace: 'Segoe UI', color: ACCENT, bold: true
});
slide.addShape(pptx.ShapeType.rect, {
    x: 0.8, y: 1.0, w: 2, h: 0.04, fill: { color: ACCENT2 }
});

slide.addText('Baza: Iznajmljivanje_Prostora  |  8 tabela  |  MySQL 8.x  |  InnoDB engine', {
    x: 0.8, y: 1.15, w: 8, h: 0.4,
    fontSize: 11, fontFace: 'Segoe UI', color: TEXT_MUTED
});

// Tabele
const tables = [
    { name: 'Korisnik', desc: 'Registrovani korisnici\n(ime, prezime, email, tip)', color: ACCENT, icon: '👤' },
    { name: 'Kategorija_prostora', desc: 'Kategorije prostora\n(svadbene sale, studiji...)', color: ACCENT2, icon: '📁' },
    { name: 'Prostor', desc: 'Prostori za iznajmljivanje\n(naziv, kapacitet, cena)', color: GREEN, icon: '🏢' },
    { name: 'Usluga', desc: 'Dodatne usluge\n(ozvučenje, projektor...)', color: YELLOW, icon: '🔧' },
    { name: 'Rezervacija', desc: 'Rezervacije prostora\n(datumi, status, osobe)', color: BLUE, icon: '📅' },
    { name: 'Obavestenje', desc: 'Sistemska obaveštenja\n(poruka, datum)', color: RED, icon: '🔔' },
    { name: 'Prostor_Usluga', desc: 'Veza prostor ↔ usluga\n(M:N relacija)', color: TEXT_MUTED, icon: '🔗' },
    { name: 'Rezervacija_Usluga', desc: 'Veza rezervacija ↔ usluga\n(M:N relacija)', color: TEXT_MUTED, icon: '🔗' },
];

tables.forEach((t, i) => {
    const col = i % 4;
    const row = Math.floor(i / 4);
    const x = 0.8 + col * 2.2;
    const y = 1.7 + row * 2.6;

    addCard(slide, x, y, 2.0, 2.2);
    slide.addText(t.icon, {
        x: x + 0.1, y: y + 0.15, w: 0.5, h: 0.5,
        fontSize: 22, fontFace: 'Segoe UI'
    });
    slide.addText(t.name, {
        x: x + 0.1, y: y + 0.7, w: 1.8, h: 0.5,
        fontSize: 11, fontFace: 'Segoe UI', color: t.color, bold: true
    });
    slide.addText(t.desc, {
        x: x + 0.1, y: y + 1.2, w: 1.8, h: 0.8,
        fontSize: 9, fontFace: 'Segoe UI', color: TEXT_MUTED, lineSpacingMultiple: 1.3
    });
});

// =====================================================
// SLIDE 4: BAZA — PROCEDURE, FUNKCIJE, TRIGERI
// =====================================================
slide = pptx.addSlide();
addBg(slide);

slide.addText('Baza Podataka — Napredne Komponente', {
    x: 0.8, y: 0.3, w: 8, h: 0.7,
    fontSize: 30, fontFace: 'Segoe UI', color: ACCENT, bold: true
});
slide.addShape(pptx.ShapeType.rect, {
    x: 0.8, y: 1.0, w: 2, h: 0.04, fill: { color: ACCENT2 }
});

// Procedure
addCard(slide, 0.5, 1.3, 3.0, 3.5);
slide.addText('⚙️ Procedure (3)', {
    x: 0.7, y: 1.4, w: 2.6, h: 0.5,
    fontSize: 16, fontFace: 'Segoe UI', color: ACCENT2, bold: true
});
slide.addText(
    'Dodaj_Rezervaciju\n' +
    'Unosi novu rezervaciju u bazu\nsa svim potrebnim podacima.\n\n' +
    'potvrdi_i_zavrsi_rezervaciju\n' +
    'Automatski prepoznaje da li\ntreba potvrditi ili završiti.\n\n' +
    'Otkazi_Rezervaciju\n' +
    'Menja status u \'otkazana\'.',
    {
        x: 0.7, y: 1.9, w: 2.6, h: 2.8,
        fontSize: 10, fontFace: 'Segoe UI', color: TEXT, lineSpacingMultiple: 1.2
    }
);

// Funkcije
addCard(slide, 3.7, 1.3, 2.8, 3.5);
slide.addText('📊 Funkcije (2)', {
    x: 3.9, y: 1.4, w: 2.4, h: 0.5,
    fontSize: 16, fontFace: 'Segoe UI', color: GREEN, bold: true
});
slide.addText(
    'Izracunaj_Ukupnu_Cenu\n' +
    'Računa ukupnu cenu:\nosnovna cena prostora +\nzbir cena svih usluga.\n\n' +
    'Prostor_Dostupan\n' +
    'Proverava da li je prostor\nslobodan za izabrani period.\nVraća TRUE/FALSE.',
    {
        x: 3.9, y: 1.9, w: 2.4, h: 2.8,
        fontSize: 10, fontFace: 'Segoe UI', color: TEXT, lineSpacingMultiple: 1.2
    }
);

// Trigeri
addCard(slide, 6.7, 1.3, 3.0, 3.5);
slide.addText('⚡ Trigeri (3)', {
    x: 6.9, y: 1.4, w: 2.6, h: 0.5,
    fontSize: 16, fontFace: 'Segoe UI', color: YELLOW, bold: true
});
slide.addText(
    'BEFORE INSERT\n' +
    'Proverava dostupnost prostora.\nSprečava duplu rezervaciju.\n\n' +
    'AFTER INSERT\n' +
    'Automatski kreira obaveštenje\nkada se napravi rezervacija.\n\n' +
    'AFTER UPDATE\n' +
    'Obaveštava korisnika o promeni\nstatusa (potvrda/otkazivanje).',
    {
        x: 6.9, y: 1.9, w: 2.6, h: 2.8,
        fontSize: 10, fontFace: 'Segoe UI', color: TEXT, lineSpacingMultiple: 1.2
    }
);

// VIEW
addCard(slide, 0.5, 5.1, 9.2, 1.8);
slide.addText('👁️  VIEW + Složeni upiti', {
    x: 0.7, y: 5.2, w: 4, h: 0.5,
    fontSize: 16, fontFace: 'Segoe UI', color: ACCENT, bold: true
});
slide.addText(
    'vw_Pregled_Rezervacija — View koji spaja Rezervaciju, Korisnika i Prostor za pregledni prikaz svih rezervacija.\n' +
    'INNER JOIN, LEFT JOIN, RIGHT JOIN — Složeni upiti sa više uslova za filtriranje i kombinovanje podataka.\n' +
    'UNION — Prikaz korisnika koji imaju i koji nemaju rezervaciju.  |  CASE — Grananje za popularnost prostora.\n' +
    'Podupiti — Prostori sa cenom većom od prosečne cene.',
    {
        x: 0.7, y: 5.65, w: 8.8, h: 1.1,
        fontSize: 10, fontFace: 'Segoe UI', color: TEXT_MUTED, lineSpacingMultiple: 1.4
    }
);

// =====================================================
// SLIDE 5: ARHITEKTURA APLIKACIJE
// =====================================================
slide = pptx.addSlide();
addBg(slide);

slide.addText('Arhitektura Aplikacije', {
    x: 0.8, y: 0.3, w: 8, h: 0.7,
    fontSize: 30, fontFace: 'Segoe UI', color: ACCENT, bold: true
});
slide.addShape(pptx.ShapeType.rect, {
    x: 0.8, y: 1.0, w: 2, h: 0.04, fill: { color: ACCENT2 }
});

// Frontend box
addCard(slide, 0.5, 1.5, 3.0, 4.0, { color: '1E2A45' });
slide.addText('🎨 FRONTEND', {
    x: 0.7, y: 1.6, w: 2.6, h: 0.5,
    fontSize: 18, fontFace: 'Segoe UI', color: ACCENT2, bold: true
});
slide.addText('public/ folder', {
    x: 0.7, y: 2.0, w: 2.6, h: 0.3,
    fontSize: 10, fontFace: 'Segoe UI', color: TEXT_MUTED
});
slide.addText(
    '• index.html\n  Glavna stranica (SPA)\n\n' +
    '• css/style.css\n  Premium dark-mode dizajn\n\n' +
    '• js/*.js (7 fajlova)\n  Moduli za svaku tabelu\n  API wrapper, navigacija',
    {
        x: 0.7, y: 2.4, w: 2.6, h: 2.8,
        fontSize: 10, fontFace: 'Segoe UI', color: TEXT, lineSpacingMultiple: 1.25
    }
);

// Arrow 1
slide.addText('→  HTTP  →', {
    x: 3.5, y: 3.0, w: 1.2, h: 0.5,
    fontSize: 12, fontFace: 'Segoe UI', color: ACCENT, bold: true, align: 'center'
});
slide.addText('fetch()', {
    x: 3.5, y: 3.4, w: 1.2, h: 0.3,
    fontSize: 9, fontFace: 'Segoe UI', color: TEXT_MUTED, align: 'center'
});

// Backend box
addCard(slide, 4.7, 1.5, 2.8, 4.0, { color: '1E2A45' });
slide.addText('⚙️ BACKEND', {
    x: 4.9, y: 1.6, w: 2.4, h: 0.5,
    fontSize: 18, fontFace: 'Segoe UI', color: GREEN, bold: true
});
slide.addText('server/ folder', {
    x: 4.9, y: 2.0, w: 2.4, h: 0.3,
    fontSize: 10, fontFace: 'Segoe UI', color: TEXT_MUTED
});
slide.addText(
    '• server.js\n  Express server (port 3000)\n\n' +
    '• models/ (6 klasa)\n  SQL upiti za svaku tabelu\n\n' +
    '• routes/ (6 fajlova)\n  REST API endpointi\n  GET/POST/PUT/DELETE',
    {
        x: 4.9, y: 2.4, w: 2.4, h: 2.8,
        fontSize: 10, fontFace: 'Segoe UI', color: TEXT, lineSpacingMultiple: 1.25
    }
);

// Arrow 2
slide.addText('→  SQL  →', {
    x: 7.5, y: 3.0, w: 1.0, h: 0.5,
    fontSize: 12, fontFace: 'Segoe UI', color: GREEN, bold: true, align: 'center'
});
slide.addText('mysql2', {
    x: 7.5, y: 3.4, w: 1.0, h: 0.3,
    fontSize: 9, fontFace: 'Segoe UI', color: TEXT_MUTED, align: 'center'
});

// Database box
addCard(slide, 8.3, 1.5, 1.5, 4.0, { color: '1E2A45' });
slide.addText('🗄️', {
    x: 8.3, y: 1.6, w: 1.5, h: 0.5,
    fontSize: 22, fontFace: 'Segoe UI', align: 'center'
});
slide.addText('MySQL', {
    x: 8.3, y: 2.1, w: 1.5, h: 0.4,
    fontSize: 14, fontFace: 'Segoe UI', color: YELLOW, bold: true, align: 'center'
});
slide.addText(
    '8 tabela\n1 view\n3 procedure\n2 funkcije\n3 trigera',
    {
        x: 8.3, y: 2.6, w: 1.5, h: 2.5,
        fontSize: 10, fontFace: 'Segoe UI', color: TEXT, lineSpacingMultiple: 1.5, align: 'center'
    }
);

// Tok podataka
addCard(slide, 0.5, 5.8, 9.3, 1.1);
slide.addText('📡  Tok podataka:', {
    x: 0.7, y: 5.85, w: 2, h: 0.4,
    fontSize: 12, fontFace: 'Segoe UI', color: ACCENT2, bold: true
});
slide.addText(
    'Korisnik klikne dugme  →  JavaScript šalje HTTP zahtev (fetch)  →  Express prima zahtev  →  Model izvršava SQL upit  →  MySQL vraća podatke  →  JSON odgovor  →  Frontend renderuje tabelu',
    {
        x: 0.7, y: 6.2, w: 8.8, h: 0.5,
        fontSize: 10, fontFace: 'Segoe UI', color: TEXT_MUTED, lineSpacingMultiple: 1.3
    }
);

// =====================================================
// SLIDE 6: CRUD OPERACIJE
// =====================================================
slide = pptx.addSlide();
addBg(slide);

slide.addText('CRUD Operacije', {
    x: 0.8, y: 0.3, w: 8, h: 0.7,
    fontSize: 30, fontFace: 'Segoe UI', color: ACCENT, bold: true
});
slide.addShape(pptx.ShapeType.rect, {
    x: 0.8, y: 1.0, w: 2, h: 0.04, fill: { color: ACCENT2 }
});

const crudOps = [
    { letter: 'C', word: 'CREATE', desc: 'Dodavanje novih podataka u bazu.\nKorisnik popunjava formular,\npodaci se šalju na server\ni unose u MySQL tabelu.', method: 'POST /api/...', color: GREEN, icon: '➕' },
    { letter: 'R', word: 'READ', desc: 'Čitanje i prikaz podataka.\nPodaci se učitavaju iz baze\ni prikazuju u tabeli na\nfrontend stranici.', method: 'GET /api/...', color: BLUE, icon: '📖' },
    { letter: 'U', word: 'UPDATE', desc: 'Ažuriranje postojećih podataka.\nKorisnik menja vrednosti u\nformularu, promene se\nčuvaju u bazi.', method: 'PUT /api/.../:id', color: YELLOW, icon: '✏️' },
    { letter: 'D', word: 'DELETE', desc: 'Brisanje podataka iz baze.\nSa potvrdom pre brisanja\nkako bi se sprečilo\nslučajno brisanje.', method: 'DELETE /api/.../:id', color: RED, icon: '🗑️' },
];

crudOps.forEach((op, i) => {
    const x = 0.5 + i * 2.4;
    addCard(slide, x, 1.3, 2.2, 4.2);

    slide.addText(op.icon, {
        x: x + 0.1, y: 1.4, w: 2.0, h: 0.5,
        fontSize: 28, fontFace: 'Segoe UI', align: 'center'
    });

    slide.addText(op.word, {
        x: x + 0.1, y: 1.95, w: 2.0, h: 0.5,
        fontSize: 20, fontFace: 'Segoe UI', color: op.color, bold: true, align: 'center'
    });

    slide.addText(op.desc, {
        x: x + 0.2, y: 2.5, w: 1.8, h: 1.5,
        fontSize: 10, fontFace: 'Segoe UI', color: TEXT, lineSpacingMultiple: 1.3
    });

    // Method badge
    addCard(slide, x + 0.2, 4.3, 1.8, 0.4, { color: DARK2 });
    slide.addText(op.method, {
        x: x + 0.2, y: 4.3, w: 1.8, h: 0.4,
        fontSize: 9, fontFace: 'Consolas', color: op.color, align: 'center'
    });

    slide.addText(`HTTP ${['POST','GET','PUT','DELETE'][i]}`, {
        x: x + 0.2, y: 4.85, w: 1.8, h: 0.3,
        fontSize: 8, fontFace: 'Segoe UI', color: TEXT_MUTED, align: 'center'
    });
});

// Bottom note
addCard(slide, 0.5, 5.8, 9.2, 1.1);
slide.addText('Sve CRUD operacije su implementirane za:', {
    x: 0.7, y: 5.85, w: 8, h: 0.35,
    fontSize: 12, fontFace: 'Segoe UI', color: ACCENT2, bold: true
});
slide.addText(
    'Korisnici  •  Kategorije prostora  •  Prostori  •  Usluge  •  Rezervacije  •  Obaveštenja',
    {
        x: 0.7, y: 6.2, w: 8.8, h: 0.35,
        fontSize: 12, fontFace: 'Segoe UI', color: TEXT
    }
);

// =====================================================
// SLIDE 7: GUI PRIKAZ
// =====================================================
slide = pptx.addSlide();
addBg(slide);

slide.addText('GUI — Korisnički Interfejs', {
    x: 0.8, y: 0.3, w: 8, h: 0.7,
    fontSize: 30, fontFace: 'Segoe UI', color: ACCENT, bold: true
});
slide.addShape(pptx.ShapeType.rect, {
    x: 0.8, y: 1.0, w: 2, h: 0.04, fill: { color: ACCENT2 }
});

const guiFeatures = [
    { title: '📊 Dashboard', desc: 'Statistika sistema, poslednje\nrezervacije, popularnost prostora', x: 0.5, y: 1.3 },
    { title: '📋 Tabele podataka', desc: 'Stilizovane tabele za prikaz\nsvih podataka iz baze', x: 3.4, y: 1.3 },
    { title: '📝 Formulari', desc: 'Modalni prozori za unos i\nizmenu podataka sa validacijom', x: 6.3, y: 1.3 },
    { title: '🔍 Provera dostupnosti', desc: 'Provera da li je prostor\nslobodan za izabrani period', x: 0.5, y: 3.2 },
    { title: '💰 Obračun cene', desc: 'Automatski obračun ukupne cene\n(prostor + izabrane usluge)', x: 3.4, y: 3.2 },
    { title: '🔔 Obaveštenja', desc: 'Automatska obaveštenja generisana\ntrigerima u bazi podataka', x: 6.3, y: 3.2 },
    { title: '🎨 Premium dizajn', desc: 'Dark mode, gradijenti, animacije,\nresponsivan layout', x: 0.5, y: 5.1 },
    { title: '✅ Status badge-ovi', desc: 'Aktivna (plava), Potvrđena (zelena),\nOtkazana (crvena), Završena', x: 3.4, y: 5.1 },
    { title: '⚡ Toast poruke', desc: 'Obaveštenja o uspešnim i\nneuspešnim operacijama', x: 6.3, y: 5.1 },
];

guiFeatures.forEach(f => {
    addCard(slide, f.x, f.y, 2.7, 1.6);
    slide.addText(f.title, {
        x: f.x + 0.15, y: f.y + 0.1, w: 2.4, h: 0.45,
        fontSize: 13, fontFace: 'Segoe UI', color: ACCENT2, bold: true
    });
    slide.addText(f.desc, {
        x: f.x + 0.15, y: f.y + 0.6, w: 2.4, h: 0.8,
        fontSize: 10, fontFace: 'Segoe UI', color: TEXT_MUTED, lineSpacingMultiple: 1.3
    });
});

// =====================================================
// SLIDE 8: POKRETANJE
// =====================================================
slide = pptx.addSlide();
addBg(slide);

slide.addText('Pokretanje Projekta', {
    x: 0.8, y: 0.3, w: 8, h: 0.7,
    fontSize: 30, fontFace: 'Segoe UI', color: ACCENT, bold: true
});
slide.addShape(pptx.ShapeType.rect, {
    x: 0.8, y: 1.0, w: 2, h: 0.04, fill: { color: ACCENT2 }
});

const steps = [
    { num: '1', title: 'Pokrenuti WAMP Server', desc: 'Pokrenuti WampServer kako bi MySQL baza bila aktivna.\nIkonica u taskbaru treba da bude zelena.', color: GREEN },
    { num: '2', title: 'Importovati bazu', desc: 'Otvoriti phpMyAdmin → Import → Izabrati database/schema.sql\n→ Kliknuti "Go". Baza sa svim podacima će biti kreirana.', color: ACCENT2 },
    { num: '3', title: 'Pokrenuti server', desc: 'Dupli klik na POKRENI.bat fajl.\nServer koristi portable Node.js — NEMA instalacije.', color: YELLOW },
    { num: '4', title: 'Otvoriti aplikaciju', desc: 'U web browseru otvoriti adresu:\nhttp://localhost:3000', color: ACCENT },
];

steps.forEach((s, i) => {
    const y = 1.3 + i * 1.5;
    addCard(slide, 0.5, y, 9.2, 1.2);

    // Number circle
    slide.addShape(pptx.ShapeType.ellipse, {
        x: 0.7, y: y + 0.2, w: 0.7, h: 0.7,
        fill: { color: s.color }
    });
    slide.addText(s.num, {
        x: 0.7, y: y + 0.2, w: 0.7, h: 0.7,
        fontSize: 22, fontFace: 'Segoe UI', color: DARK, bold: true, align: 'center', valign: 'middle'
    });

    slide.addText(s.title, {
        x: 1.7, y: y + 0.1, w: 7.5, h: 0.4,
        fontSize: 16, fontFace: 'Segoe UI', color: s.color, bold: true
    });
    slide.addText(s.desc, {
        x: 1.7, y: y + 0.5, w: 7.5, h: 0.6,
        fontSize: 11, fontFace: 'Segoe UI', color: TEXT_MUTED, lineSpacingMultiple: 1.3
    });
});

// =====================================================
// SLIDE 9: ZAKLJUČAK
// =====================================================
slide = pptx.addSlide();
slide.background = { color: DARK };

slide.addShape(pptx.ShapeType.ellipse, {
    x: 6, y: -2, w: 6, h: 6,
    fill: { color: ACCENT, transparency: 92 }
});
slide.addShape(pptx.ShapeType.ellipse, {
    x: -2, y: 4, w: 5, h: 5,
    fill: { color: ACCENT2, transparency: 93 }
});

slide.addText('Zaključak', {
    x: 0.8, y: 0.5, w: 8, h: 0.7,
    fontSize: 30, fontFace: 'Segoe UI', color: ACCENT, bold: true
});

addCard(slide, 0.8, 1.5, 8.4, 4.5);

slide.addText(
    '✅  Projektovana i kreirana MySQL baza sa 8 tabela,\n' +
    '     3 procedure, 2 funkcije, 3 trigera i 1 pogledom (VIEW).\n\n' +
    '✅  Izgrađen Node.js backend sa Express framework-om,\n' +
    '     6 modela i 6 REST API ruta za sve CRUD operacije.\n\n' +
    '✅  Kreiran moderan web interfejs sa premium dark-mode\n' +
    '     dizajnom, tabelama, formularima i interaktivnim elementima.\n\n' +
    '✅  Implementirana provera dostupnosti prostora, automatski\n' +
    '     obračun cene i sistem obaveštenja putem trigera.\n\n' +
    '✅  Testiran rad aplikacije — svi CRUD pozivi rade ispravno,\n' +
    '     podaci se ispravno prikazuju i čuvaju u bazi.',
    {
        x: 1.2, y: 1.7, w: 7.6, h: 4.0,
        fontSize: 13, fontFace: 'Segoe UI', color: TEXT, lineSpacingMultiple: 1.3
    }
);

slide.addText('Hvala na pažnji!', {
    x: 0, y: 6.3, w: '100%', h: 0.6,
    fontSize: 24, fontFace: 'Segoe UI', color: ACCENT2, bold: true, align: 'center'
});

// ===== SAVE =====
const outputPath = 'c:\\Users\\nisli\\Desktop\\antigrav\\ag3 baze\\Prezentacija_Iznajmljivanje_Prostora.pptx';

pptx.writeFile({ fileName: outputPath })
    .then(() => {
        console.log(`✅ Prezentacija sacuvana: ${outputPath}`);
        process.exit(0);
    })
    .catch(err => {
        console.error('❌ Greska:', err);
        process.exit(1);
    });
