// ===== DASHBOARD MODUL =====

const DashboardModule = {
    async load() {
        try {
            const [korisnici, prostori, rezervacije, statistika, obavestenja] = await Promise.all([
                api.get('/korisnici'),
                api.get('/prostori'),
                api.get('/rezervacije'),
                api.get('/rezervacije/statistika'),
                api.get('/obavestenja')
            ]);

            // Statistika
            document.getElementById('stat-prostori').textContent = prostori.length;
            document.getElementById('stat-korisnici').textContent = korisnici.length;

            const aktivne = statistika.find(s => s.status === 'aktivna');
            const potvrdjena = statistika.find(s => s.status === 'potvrdjena');
            document.getElementById('stat-aktivne').textContent = 
                ((aktivne ? aktivne.broj_rezervacija : 0) + (potvrdjena ? potvrdjena.broj_rezervacija : 0));
            document.getElementById('stat-ukupno-rez').textContent = rezervacije.length;
            document.getElementById('stat-obavestenja').textContent = obavestenja.length;

            // Poslednje rezervacije
            this.renderRecentReservations(rezervacije.slice(-5).reverse());

            // Popularnost
            this.renderPopularnost();

        } catch (error) {
            console.error('Dashboard error:', error);
        }
    },

    renderRecentReservations(rezervacije) {
        const container = document.getElementById('recent-reservations');
        if (!container) return;

        if (rezervacije.length === 0) {
            container.innerHTML = '<p style="color: var(--text-muted); text-align: center; padding: 20px;">Nema rezervacija</p>';
            return;
        }

        container.innerHTML = rezervacije.map(r => {
            const datumOd = new Date(r.datum_od).toLocaleDateString('sr-RS');
            return `
                <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px 0; border-bottom: 1px solid var(--border);">
                    <div>
                        <div style="font-weight: 600; font-size: 13px;">${r.korisnik_ime || 'N/A'}</div>
                        <div style="font-size: 12px; color: var(--text-muted);">${r.prostor_naziv || 'N/A'} • ${datumOd}</div>
                    </div>
                    <span class="badge badge-${r.status}"><span class="badge-dot"></span>${r.status}</span>
                </div>`;
        }).join('');
    },

    async renderPopularnost() {
        try {
            const data = await api.get('/prostori/popularnost');
            const container = document.getElementById('popularnost-list');
            if (!container) return;

            container.innerHTML = data.map(p => `
                <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px 0; border-bottom: 1px solid var(--border);">
                    <div>
                        <div style="font-weight: 600; font-size: 13px;">${p.naziv}</div>
                        <div style="font-size: 12px; color: var(--text-muted);">${p.broj_rezervacija} rezervacija</div>
                    </div>
                    <span class="badge ${p.popularnost === 'Veoma trazen' ? 'badge-potvrdjena' : p.popularnost === 'Slabo trazen' ? 'badge-aktivna' : 'badge-otkazana'}">
                        ${p.popularnost}
                    </span>
                </div>
            `).join('');
        } catch (e) { /* ignore */ }
    }
};

// ===== NAVIGATION =====

function navigateTo(section) {
    // Update active nav
    document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
    const activeNav = document.querySelector(`[data-section="${section}"]`);
    if (activeNav) activeNav.classList.add('active');

    // Show/hide sections
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    const activeSection = document.getElementById(`section-${section}`);
    if (activeSection) {
        activeSection.classList.remove('active');
        // Trigger reflow for animation
        void activeSection.offsetWidth;
        activeSection.classList.add('active');
    }

    // Load data
    switch (section) {
        case 'dashboard': DashboardModule.load(); break;
        case 'korisnici': KorisniciModule.load(); break;
        case 'prostori': ProstoriModule.load(); break;
        case 'kategorije': KategorijeModule.load(); break;
        case 'usluge': UslugeModule.load(); break;
        case 'rezervacije': RezervacijeModule.load(); break;
        case 'obavestenja': ObavestenjaModule.load(); break;
    }
}

// ===== MODAL HELPERS =====

function openModal(content) {
    const overlay = document.getElementById('modal-overlay');
    const modal = document.getElementById('modal-content');
    modal.innerHTML = content;
    overlay.classList.add('active');
}

function closeModal() {
    const overlay = document.getElementById('modal-overlay');
    overlay.classList.remove('active');
}

// ===== CONFIRM DIALOG =====

let confirmCallback = null;

function showConfirm(title, message, callback) {
    confirmCallback = callback;
    document.getElementById('confirm-title').textContent = title;
    document.getElementById('confirm-message').textContent = message;
    document.getElementById('confirm-overlay').classList.add('active');
}

function confirmYes() {
    document.getElementById('confirm-overlay').classList.remove('active');
    if (confirmCallback) confirmCallback();
    confirmCallback = null;
}

function confirmNo() {
    document.getElementById('confirm-overlay').classList.remove('active');
    confirmCallback = null;
}

// ===== TOAST =====

function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    const icons = { success: '✅', error: '❌', info: 'ℹ️' };
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `<span>${icons[type] || ''}</span> ${message}`;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3500);
}

// ===== TEST CONNECTION =====

async function testDbConnection() {
    try {
        const data = await api.get('/test');
        const statusEl = document.getElementById('db-status');
        if (data.status === 'OK') {
            statusEl.className = 'db-status';
            statusEl.innerHTML = '<div class="db-status-dot"></div> Baza povezana';
        } else {
            statusEl.className = 'db-status error';
            statusEl.innerHTML = '<div class="db-status-dot"></div> Greška konekcije';
        }
    } catch (error) {
        const statusEl = document.getElementById('db-status');
        statusEl.className = 'db-status error';
        statusEl.innerHTML = '<div class="db-status-dot"></div> Server nedostupan';
    }
}

// ===== INIT =====

document.addEventListener('DOMContentLoaded', () => {
    testDbConnection();
    navigateTo('dashboard');

    // Close modal on overlay click
    document.getElementById('modal-overlay').addEventListener('click', (e) => {
        if (e.target === e.currentTarget) closeModal();
    });

    // Close confirm on overlay click
    document.getElementById('confirm-overlay').addEventListener('click', (e) => {
        if (e.target === e.currentTarget) confirmNo();
    });

    // Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
            confirmNo();
        }
    });
});
