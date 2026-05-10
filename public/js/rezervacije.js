// ===== REZERVACIJE MODUL =====

const RezervacijeModule = {
    korisnici: [],
    prostori: [],

    async load() {
        try {
            const [rezervacije, korisnici, prostori] = await Promise.all([
                api.get('/rezervacije'),
                api.get('/korisnici'),
                api.get('/prostori')
            ]);
            this.korisnici = korisnici;
            this.prostori = prostori;
            this.renderTable(rezervacije);
        } catch (error) {
            showToast('Greska pri ucitavanju rezervacija: ' + error.message, 'error');
        }
    },

    renderTable(rezervacije) {
        const tbody = document.querySelector('#rezervacije-table tbody');
        if (!tbody) return;

        if (rezervacije.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="9" class="table-empty">
                        <div class="table-empty-icon">📅</div>
                        <div>Nema rezervacija u bazi</div>
                    </td>
                </tr>`;
            return;
        }

        tbody.innerHTML = rezervacije.map(r => {
            const datumOd = new Date(r.datum_od).toLocaleDateString('sr-RS');
            const datumDo = new Date(r.datum_do).toLocaleDateString('sr-RS');

            return `
                <tr>
                    <td>${r.ID_Rezervacije}</td>
                    <td><strong>${r.korisnik_ime}</strong></td>
                    <td>${r.prostor_naziv}</td>
                    <td>${datumOd}</td>
                    <td>${datumDo}</td>
                    <td>${r.broj_osoba}</td>
                    <td>
                        <span class="badge badge-${r.status}">
                            <span class="badge-dot"></span>${r.status}
                        </span>
                    </td>
                    <td>
                        <span class="price" id="cena-${r.ID_Rezervacije}">-</span>
                    </td>
                    <td>
                        <div class="btn-group">
                            <button class="btn btn-secondary btn-sm btn-icon" onclick="RezervacijeModule.viewUsluge(${r.ID_Rezervacije})" title="Usluge">🔧</button>
                            ${r.status === 'aktivna' ? `
                                <button class="btn btn-success btn-sm btn-icon" onclick="RezervacijeModule.potvrdi(${r.ID_Rezervacije})" title="Potvrdi">✅</button>
                                <button class="btn btn-warning btn-sm btn-icon" onclick="RezervacijeModule.otkazi(${r.ID_Rezervacije})" title="Otkazi">❌</button>
                            ` : ''}
                            ${r.status === 'potvrdjena' ? `
                                <button class="btn btn-warning btn-sm btn-icon" onclick="RezervacijeModule.otkazi(${r.ID_Rezervacije})" title="Otkazi">❌</button>
                            ` : ''}
                            <button class="btn btn-secondary btn-sm btn-icon" onclick="RezervacijeModule.edit(${r.ID_Rezervacije})" title="Izmeni">✏️</button>
                            <button class="btn btn-danger btn-sm btn-icon" onclick="RezervacijeModule.confirmDelete(${r.ID_Rezervacije})" title="Obrisi">🗑️</button>
                        </div>
                    </td>
                </tr>`;
        }).join('');

        // Ucitaj cene
        rezervacije.forEach(r => this.loadCena(r.ID_Rezervacije));
    },

    async loadCena(id) {
        try {
            const data = await api.get(`/rezervacije/${id}/cena`);
            const el = document.getElementById(`cena-${id}`);
            if (el) el.textContent = parseFloat(data.ukupna_cena).toFixed(2);
        } catch (e) { /* ignore */ }
    },

    openForm(data = null) {
        const isEdit = data !== null;

        const korisnikOptions = this.korisnici.map(k =>
            `<option value="${k.ID_Korisnika}" ${isEdit && data.ID_Korisnika == k.ID_Korisnika ? 'selected' : ''}>${k.ime} ${k.prezime}</option>`
        ).join('');

        const prostorOptions = this.prostori.map(p =>
            `<option value="${p.ID_Prostora}" ${isEdit && data.ID_Prostora == p.ID_Prostora ? 'selected' : ''}>${p.naziv} (kap. ${p.kapacitet})</option>`
        ).join('');

        const today = new Date().toISOString().split('T')[0];
        const datumOd = isEdit ? new Date(data.datum_od).toISOString().split('T')[0] : today;
        const datumDo = isEdit ? new Date(data.datum_do).toISOString().split('T')[0] : today;

        const modalHtml = `
            <div class="modal-header">
                <h3>${isEdit ? 'Izmeni Rezervaciju' : 'Nova Rezervacija'}</h3>
                <button class="modal-close" onclick="closeModal()">✕</button>
            </div>
            <div class="modal-body">
                <input type="hidden" id="form-rez-id" value="${isEdit ? data.ID_Rezervacije : ''}">
                <div class="form-group">
                    <label class="form-label">Korisnik</label>
                    <select class="form-control" id="form-rez-korisnik" required>
                        <option value="">-- Izaberite korisnika --</option>
                        ${korisnikOptions}
                    </select>
                </div>
                <div class="form-group">
                    <label class="form-label">Prostor</label>
                    <select class="form-control" id="form-rez-prostor" required>
                        <option value="">-- Izaberite prostor --</option>
                        ${prostorOptions}
                    </select>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label class="form-label">Datum od</label>
                        <input type="date" class="form-control" id="form-rez-datum-od" value="${datumOd}" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Datum do</label>
                        <input type="date" class="form-control" id="form-rez-datum-do" value="${datumDo}" required>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label class="form-label">Broj osoba</label>
                        <input type="number" class="form-control" id="form-rez-osobe" placeholder="Broj osoba" value="${isEdit ? data.broj_osoba : ''}" min="1" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Status</label>
                        <select class="form-control" id="form-rez-status">
                            <option value="aktivna" ${isEdit && data.status === 'aktivna' ? 'selected' : ''}>Aktivna</option>
                            <option value="potvrdjena" ${isEdit && data.status === 'potvrdjena' ? 'selected' : ''}>Potvrdjena</option>
                            <option value="otkazana" ${isEdit && data.status === 'otkazana' ? 'selected' : ''}>Otkazana</option>
                            <option value="zavrsena" ${isEdit && data.status === 'zavrsena' ? 'selected' : ''}>Zavrsena</option>
                        </select>
                    </div>
                </div>
                ${!isEdit ? `
                <div id="dostupnost-info" style="margin-top: 4px;"></div>
                ` : ''}
            </div>
            <div class="modal-footer">
                ${!isEdit ? `<button class="btn btn-secondary" onclick="RezervacijeModule.checkDostupnost()">🔍 Proveri dostupnost</button>` : ''}
                <button class="btn btn-secondary" onclick="closeModal()">Otkaži</button>
                <button class="btn btn-primary" onclick="RezervacijeModule.save()">
                    ${isEdit ? '💾 Sačuvaj' : '➕ Kreiraj'}
                </button>
            </div>`;
        openModal(modalHtml);
    },

    async checkDostupnost() {
        const prostorId = document.getElementById('form-rez-prostor').value;
        const datumOd = document.getElementById('form-rez-datum-od').value;
        const datumDo = document.getElementById('form-rez-datum-do').value;
        const infoEl = document.getElementById('dostupnost-info');

        if (!prostorId || !datumOd || !datumDo) {
            showToast('Izaberite prostor i datume', 'error');
            return;
        }

        try {
            const data = await api.get(`/prostori/${prostorId}/dostupnost?datum_od=${datumOd}&datum_do=${datumDo}`);
            if (data.dostupan) {
                infoEl.innerHTML = '<div class="badge badge-potvrdjena" style="padding: 8px 16px;"><span class="badge-dot"></span> Prostor je dostupan za izabrani period!</div>';
            } else {
                infoEl.innerHTML = '<div class="badge badge-otkazana" style="padding: 8px 16px;"><span class="badge-dot"></span> Prostor NIJE dostupan za izabrani period.</div>';
            }
        } catch (error) {
            showToast('Greska: ' + error.message, 'error');
        }
    },

    async edit(id) {
        try {
            const data = await api.get(`/rezervacije/${id}`);
            this.openForm(data);
        } catch (error) {
            showToast('Greska: ' + error.message, 'error');
        }
    },

    async save() {
        const id = document.getElementById('form-rez-id').value;
        const data = {
            ID_Korisnika: parseInt(document.getElementById('form-rez-korisnik').value),
            ID_Prostora: parseInt(document.getElementById('form-rez-prostor').value),
            datum_od: document.getElementById('form-rez-datum-od').value,
            datum_do: document.getElementById('form-rez-datum-do').value,
            broj_osoba: parseInt(document.getElementById('form-rez-osobe').value),
            status: document.getElementById('form-rez-status').value
        };

        if (!data.ID_Korisnika || !data.ID_Prostora || !data.datum_od || !data.datum_do || !data.broj_osoba) {
            showToast('Popunite sva obavezna polja', 'error');
            return;
        }

        try {
            if (id) {
                await api.put(`/rezervacije/${id}`, data);
                showToast('Rezervacija uspesno azurirana', 'success');
            } else {
                await api.post('/rezervacije', data);
                showToast('Rezervacija uspesno kreirana', 'success');
            }
            closeModal();
            this.load();
            DashboardModule.load(); // Osvezi dashboard statistiku
        } catch (error) {
            showToast('Greska: ' + error.message, 'error');
        }
    },

    async potvrdi(id) {
        try {
            await api.put(`/rezervacije/${id}/potvrdi`, {});
            showToast('Rezervacija potvrdjena/zavrsena', 'success');
            this.load();
        } catch (error) {
            showToast('Greska: ' + error.message, 'error');
        }
    },

    async otkazi(id) {
        showConfirm(
            'Otkazivanje rezervacije',
            'Da li ste sigurni da zelite da otkazete ovu rezervaciju?',
            async () => {
                try {
                    await api.put(`/rezervacije/${id}/otkazi`, {});
                    showToast('Rezervacija otkazana', 'success');
                    this.load();
                } catch (error) {
                    showToast('Greska: ' + error.message, 'error');
                }
            }
        );
    },

    async viewUsluge(id) {
        try {
            const [rezUsluge, sveUsluge] = await Promise.all([
                api.get(`/rezervacije/${id}/usluge`),
                api.get('/usluge')
            ]);

            const assignedIds = rezUsluge.map(u => u.ID_Usluge);

            const checkboxes = sveUsluge.map(u => `
                <label class="checkbox-item">
                    <input type="checkbox" value="${u.ID_Usluge}" ${assignedIds.includes(u.ID_Usluge) ? 'checked' : ''}
                        onchange="RezervacijeModule.toggleUsluga(${id}, ${u.ID_Usluge}, this.checked)">
                    <span class="checkbox-label">${u.naziv}</span>
                    <span class="checkbox-price">${parseFloat(u.cena).toFixed(2)} €</span>
                </label>
            `).join('');

            const cenaData = await api.get(`/rezervacije/${id}/cena`);

            const modalHtml = `
                <div class="modal-header">
                    <h3>Usluge za Rezervaciju #${id}</h3>
                    <button class="modal-close" onclick="closeModal()">✕</button>
                </div>
                <div class="modal-body">
                    <p style="color: var(--text-secondary); margin-bottom: 16px; font-size: 13px;">
                        Izaberite dodatne usluge za ovu rezervaciju:
                    </p>
                    <div class="checkbox-list">
                        ${checkboxes}
                    </div>
                    <div style="margin-top: 20px; padding: 16px; background: var(--bg-input); border-radius: var(--radius-sm); border: 1px solid var(--border);">
                        <div style="display: flex; justify-content: space-between; align-items: center;">
                            <span style="color: var(--text-secondary); font-weight: 600;">Ukupna cena:</span>
                            <span class="price" style="font-size: 20px;" id="modal-ukupna-cena">${parseFloat(cenaData.ukupna_cena).toFixed(2)}</span>
                        </div>
                    </div>
                </div>
                <div class="modal-footer">
                    <button class="btn btn-primary" onclick="closeModal(); RezervacijeModule.load();">Zatvori</button>
                </div>`;
            openModal(modalHtml);
        } catch (error) {
            showToast('Greska: ' + error.message, 'error');
        }
    },

    async toggleUsluga(rezId, uslugaId, checked) {
        try {
            if (checked) {
                await api.post(`/rezervacije/${rezId}/usluge`, { ID_Usluge: uslugaId });
            } else {
                await api.delete(`/rezervacije/${rezId}/usluge/${uslugaId}`);
            }
            // Osvezi cenu
            const cenaData = await api.get(`/rezervacije/${rezId}/cena`);
            const el = document.getElementById('modal-ukupna-cena');
            if (el) el.textContent = parseFloat(cenaData.ukupna_cena).toFixed(2);
        } catch (error) {
            showToast('Greska: ' + error.message, 'error');
        }
    },

    confirmDelete(id) {
        showConfirm(
            'Brisanje rezervacije',
            `Da li ste sigurni da zelite da obrisete rezervaciju #${id}?`,
            async () => {
                try {
                    await api.delete(`/rezervacije/${id}`);
                    showToast('Rezervacija uspesno obrisana', 'success');
                    this.load();
                } catch (error) {
                    showToast('Greska: ' + error.message, 'error');
                }
            }
        );
    }
};
