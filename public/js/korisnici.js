// ===== KORISNICI MODUL =====

const KorisniciModule = {
    async load() {
        try {
            const korisnici = await api.get('/korisnici');
            this.renderTable(korisnici);
        } catch (error) {
            showToast('Greska pri ucitavanju korisnika: ' + error.message, 'error');
        }
    },

    renderTable(korisnici) {
        const tbody = document.querySelector('#korisnici-table tbody');
        if (!tbody) return;

        if (korisnici.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="7" class="table-empty">
                        <div class="table-empty-icon">👤</div>
                        <div>Nema korisnika u bazi</div>
                    </td>
                </tr>`;
            return;
        }

        tbody.innerHTML = korisnici.map(k => `
            <tr>
                <td>${k.ID_Korisnika}</td>
                <td><strong>${k.ime} ${k.prezime}</strong></td>
                <td>${k.email}</td>
                <td>${k.telefon || '-'}</td>
                <td><span class="badge badge-${k.tip_korisnika}"><span class="badge-dot"></span>${k.tip_korisnika}</span></td>
                <td>
                    <div class="btn-group">
                        <button class="btn btn-secondary btn-sm btn-icon" onclick="KorisniciModule.edit(${k.ID_Korisnika})" title="Izmeni">✏️</button>
                        <button class="btn btn-danger btn-sm btn-icon" onclick="KorisniciModule.confirmDelete(${k.ID_Korisnika}, '${k.ime} ${k.prezime}')" title="Obrisi">🗑️</button>
                    </div>
                </td>
            </tr>
        `).join('');
    },

    openForm(data = null) {
        const isEdit = data !== null;
        const modalHtml = `
            <div class="modal-header">
                <h3>${isEdit ? 'Izmeni Korisnika' : 'Dodaj Korisnika'}</h3>
                <button class="modal-close" onclick="closeModal()">✕</button>
            </div>
            <div class="modal-body">
                <input type="hidden" id="form-korisnik-id" value="${isEdit ? data.ID_Korisnika : ''}">
                <div class="form-row">
                    <div class="form-group">
                        <label class="form-label">Ime</label>
                        <input type="text" class="form-control" id="form-korisnik-ime" placeholder="Unesite ime" value="${isEdit ? data.ime : ''}" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Prezime</label>
                        <input type="text" class="form-control" id="form-korisnik-prezime" placeholder="Unesite prezime" value="${isEdit ? data.prezime : ''}" required>
                    </div>
                </div>
                <div class="form-group">
                    <label class="form-label">Email</label>
                    <input type="email" class="form-control" id="form-korisnik-email" placeholder="email@primer.com" value="${isEdit ? data.email : ''}" required>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label class="form-label">Telefon</label>
                        <input type="text" class="form-control" id="form-korisnik-telefon" placeholder="06x xxxxxxx" value="${isEdit ? (data.telefon || '') : ''}">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Tip korisnika</label>
                        <select class="form-control" id="form-korisnik-tip">
                            <option value="korisnik" ${isEdit && data.tip_korisnika === 'korisnik' ? 'selected' : ''}>Korisnik</option>
                            <option value="administrator" ${isEdit && data.tip_korisnika === 'administrator' ? 'selected' : ''}>Administrator</option>
                        </select>
                    </div>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn btn-secondary" onclick="closeModal()">Otkaži</button>
                <button class="btn btn-primary" onclick="KorisniciModule.save()">
                    ${isEdit ? '💾 Sačuvaj' : '➕ Dodaj'}
                </button>
            </div>`;
        openModal(modalHtml);
    },

    async edit(id) {
        try {
            const data = await api.get(`/korisnici/${id}`);
            this.openForm(data);
        } catch (error) {
            showToast('Greska: ' + error.message, 'error');
        }
    },

    async save() {
        const id = document.getElementById('form-korisnik-id').value;
        const data = {
            ime: document.getElementById('form-korisnik-ime').value.trim(),
            prezime: document.getElementById('form-korisnik-prezime').value.trim(),
            email: document.getElementById('form-korisnik-email').value.trim(),
            telefon: document.getElementById('form-korisnik-telefon').value.trim(),
            tip_korisnika: document.getElementById('form-korisnik-tip').value
        };

        if (!data.ime || !data.prezime || !data.email) {
            showToast('Popunite sva obavezna polja', 'error');
            return;
        }

        try {
            if (id) {
                await api.put(`/korisnici/${id}`, data);
                showToast('Korisnik uspesno azuriran', 'success');
            } else {
                await api.post('/korisnici', data);
                showToast('Korisnik uspesno dodat', 'success');
            }
            closeModal();
            this.load();
        } catch (error) {
            showToast('Greska: ' + error.message, 'error');
        }
    },

    confirmDelete(id, name) {
        showConfirm(
            'Brisanje korisnika',
            `Da li ste sigurni da zelite da obrisete korisnika "${name}"?`,
            async () => {
                try {
                    await api.delete(`/korisnici/${id}`);
                    showToast('Korisnik uspesno obrisan', 'success');
                    this.load();
                } catch (error) {
                    showToast('Greska: ' + error.message, 'error');
                }
            }
        );
    }
};
