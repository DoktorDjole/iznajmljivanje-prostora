// ===== PROSTORI MODUL =====

const ProstoriModule = {
    kategorije: [],

    async load() {
        try {
            const [prostori, kategorije] = await Promise.all([
                api.get('/prostori'),
                api.get('/kategorije')
            ]);
            this.kategorije = kategorije;
            this.renderTable(prostori);
        } catch (error) {
            showToast('Greska pri ucitavanju prostora: ' + error.message, 'error');
        }
    },

    renderTable(prostori) {
        const tbody = document.querySelector('#prostori-table tbody');
        if (!tbody) return;

        if (prostori.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="6" class="table-empty">
                        <div class="table-empty-icon">🏢</div>
                        <div>Nema prostora u bazi</div>
                    </td>
                </tr>`;
            return;
        }

        tbody.innerHTML = prostori.map(p => `
            <tr>
                <td>${p.ID_Prostora}</td>
                <td><strong>${p.naziv}</strong></td>
                <td>${p.kapacitet} osoba</td>
                <td><span class="price">${parseFloat(p.osnovna_cena).toFixed(2)}</span></td>
                <td><span class="badge badge-korisnik">${p.kategorija_naziv}</span></td>
                <td>
                    <div class="btn-group">
                        <button class="btn btn-secondary btn-sm btn-icon" onclick="ProstoriModule.viewUsluge(${p.ID_Prostora}, '${p.naziv}')" title="Usluge">🔧</button>
                        <button class="btn btn-secondary btn-sm btn-icon" onclick="ProstoriModule.edit(${p.ID_Prostora})" title="Izmeni">✏️</button>
                        <button class="btn btn-danger btn-sm btn-icon" onclick="ProstoriModule.confirmDelete(${p.ID_Prostora}, '${p.naziv}')" title="Obrisi">🗑️</button>
                    </div>
                </td>
            </tr>
        `).join('');
    },

    openForm(data = null) {
        const isEdit = data !== null;
        const katOptions = this.kategorije.map(k =>
            `<option value="${k.ID_Kategorije}" ${isEdit && data.ID_Kategorije == k.ID_Kategorije ? 'selected' : ''}>${k.naziv}</option>`
        ).join('');

        const modalHtml = `
            <div class="modal-header">
                <h3>${isEdit ? 'Izmeni Prostor' : 'Dodaj Prostor'}</h3>
                <button class="modal-close" onclick="closeModal()">✕</button>
            </div>
            <div class="modal-body">
                <input type="hidden" id="form-prostor-id" value="${isEdit ? data.ID_Prostora : ''}">
                <div class="form-group">
                    <label class="form-label">Naziv</label>
                    <input type="text" class="form-control" id="form-prostor-naziv" placeholder="Naziv prostora" value="${isEdit ? data.naziv : ''}" required>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label class="form-label">Kapacitet</label>
                        <input type="number" class="form-control" id="form-prostor-kapacitet" placeholder="Broj osoba" value="${isEdit ? data.kapacitet : ''}" min="1" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Osnovna cena (€)</label>
                        <input type="number" class="form-control" id="form-prostor-cena" placeholder="0.00" step="0.01" value="${isEdit ? data.osnovna_cena : ''}" min="0" required>
                    </div>
                </div>
                <div class="form-group">
                    <label class="form-label">Kategorija</label>
                    <select class="form-control" id="form-prostor-kategorija" required>
                        <option value="">-- Izaberite kategoriju --</option>
                        ${katOptions}
                    </select>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn btn-secondary" onclick="closeModal()">Otkaži</button>
                <button class="btn btn-primary" onclick="ProstoriModule.save()">
                    ${isEdit ? '💾 Sačuvaj' : '➕ Dodaj'}
                </button>
            </div>`;
        openModal(modalHtml);
    },

    async edit(id) {
        try {
            const data = await api.get(`/prostori/${id}`);
            this.openForm(data);
        } catch (error) {
            showToast('Greska: ' + error.message, 'error');
        }
    },

    async save() {
        const id = document.getElementById('form-prostor-id').value;
        const data = {
            naziv: document.getElementById('form-prostor-naziv').value.trim(),
            kapacitet: parseInt(document.getElementById('form-prostor-kapacitet').value),
            osnovna_cena: parseFloat(document.getElementById('form-prostor-cena').value),
            ID_Kategorije: parseInt(document.getElementById('form-prostor-kategorija').value)
        };

        if (!data.naziv || !data.kapacitet || !data.osnovna_cena || !data.ID_Kategorije) {
            showToast('Popunite sva obavezna polja', 'error');
            return;
        }

        try {
            if (id) {
                await api.put(`/prostori/${id}`, data);
                showToast('Prostor uspesno azuriran', 'success');
            } else {
                await api.post('/prostori', data);
                showToast('Prostor uspesno dodat', 'success');
            }
            closeModal();
            this.load();
        } catch (error) {
            showToast('Greska: ' + error.message, 'error');
        }
    },

    async viewUsluge(id, naziv) {
        try {
            const [prostorUsluge, sveUsluge] = await Promise.all([
                api.get(`/prostori/${id}/usluge`),
                api.get('/usluge')
            ]);

            const assignedIds = prostorUsluge.map(u => u.ID_Usluge);

            const checkboxes = sveUsluge.map(u => `
                <label class="checkbox-item">
                    <input type="checkbox" value="${u.ID_Usluge}" ${assignedIds.includes(u.ID_Usluge) ? 'checked' : ''}
                        onchange="ProstoriModule.toggleUsluga(${id}, ${u.ID_Usluge}, this.checked)">
                    <span class="checkbox-label">${u.naziv}</span>
                    <span class="checkbox-price">${parseFloat(u.cena).toFixed(2)} €</span>
                </label>
            `).join('');

            const modalHtml = `
                <div class="modal-header">
                    <h3>Usluge - ${naziv}</h3>
                    <button class="modal-close" onclick="closeModal()">✕</button>
                </div>
                <div class="modal-body">
                    <p style="color: var(--text-secondary); margin-bottom: 16px; font-size: 13px;">
                        Izaberite usluge dostupne za ovaj prostor:
                    </p>
                    <div class="checkbox-list">
                        ${checkboxes}
                    </div>
                </div>
                <div class="modal-footer">
                    <button class="btn btn-primary" onclick="closeModal()">Zatvori</button>
                </div>`;
            openModal(modalHtml);
        } catch (error) {
            showToast('Greska: ' + error.message, 'error');
        }
    },

    async toggleUsluga(prostorId, uslugaId, checked) {
        try {
            if (checked) {
                await api.post(`/prostori/${prostorId}/usluge`, { ID_Usluge: uslugaId });
            } else {
                await api.delete(`/prostori/${prostorId}/usluge/${uslugaId}`);
            }
        } catch (error) {
            showToast('Greska: ' + error.message, 'error');
        }
    },

    confirmDelete(id, name) {
        showConfirm(
            'Brisanje prostora',
            `Da li ste sigurni da zelite da obrisete prostor "${name}"?`,
            async () => {
                try {
                    await api.delete(`/prostori/${id}`);
                    showToast('Prostor uspesno obrisan', 'success');
                    this.load();
                } catch (error) {
                    showToast('Greska: ' + error.message, 'error');
                }
            }
        );
    }
};
