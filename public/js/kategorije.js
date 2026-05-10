// ===== KATEGORIJE MODUL =====

const KategorijeModule = {
    async load() {
        try {
            const kategorije = await api.get('/kategorije');
            this.renderTable(kategorije);
        } catch (error) {
            showToast('Greska pri ucitavanju kategorija: ' + error.message, 'error');
        }
    },

    renderTable(kategorije) {
        const tbody = document.querySelector('#kategorije-table tbody');
        if (!tbody) return;

        if (kategorije.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="3" class="table-empty">
                        <div class="table-empty-icon">📁</div>
                        <div>Nema kategorija u bazi</div>
                    </td>
                </tr>`;
            return;
        }

        tbody.innerHTML = kategorije.map(k => `
            <tr>
                <td>${k.ID_Kategorije}</td>
                <td><strong>${k.naziv}</strong></td>
                <td>
                    <div class="btn-group">
                        <button class="btn btn-secondary btn-sm btn-icon" onclick="KategorijeModule.edit(${k.ID_Kategorije})" title="Izmeni">✏️</button>
                        <button class="btn btn-danger btn-sm btn-icon" onclick="KategorijeModule.confirmDelete(${k.ID_Kategorije}, '${k.naziv}')" title="Obrisi">🗑️</button>
                    </div>
                </td>
            </tr>
        `).join('');
    },

    openForm(data = null) {
        const isEdit = data !== null;
        const modalHtml = `
            <div class="modal-header">
                <h3>${isEdit ? 'Izmeni Kategoriju' : 'Dodaj Kategoriju'}</h3>
                <button class="modal-close" onclick="closeModal()">✕</button>
            </div>
            <div class="modal-body">
                <input type="hidden" id="form-kategorija-id" value="${isEdit ? data.ID_Kategorije : ''}">
                <div class="form-group">
                    <label class="form-label">Naziv kategorije</label>
                    <input type="text" class="form-control" id="form-kategorija-naziv" placeholder="Unesite naziv kategorije" value="${isEdit ? data.naziv : ''}" required>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn btn-secondary" onclick="closeModal()">Otkaži</button>
                <button class="btn btn-primary" onclick="KategorijeModule.save()">
                    ${isEdit ? '💾 Sačuvaj' : '➕ Dodaj'}
                </button>
            </div>`;
        openModal(modalHtml);
    },

    async edit(id) {
        try {
            const data = await api.get(`/kategorije/${id}`);
            this.openForm(data);
        } catch (error) {
            showToast('Greska: ' + error.message, 'error');
        }
    },

    async save() {
        const id = document.getElementById('form-kategorija-id').value;
        const data = {
            naziv: document.getElementById('form-kategorija-naziv').value.trim()
        };

        if (!data.naziv) {
            showToast('Unesite naziv kategorije', 'error');
            return;
        }

        try {
            if (id) {
                await api.put(`/kategorije/${id}`, data);
                showToast('Kategorija uspesno azurirana', 'success');
            } else {
                await api.post('/kategorije', data);
                showToast('Kategorija uspesno dodata', 'success');
            }
            closeModal();
            this.load();
        } catch (error) {
            showToast('Greska: ' + error.message, 'error');
        }
    },

    confirmDelete(id, name) {
        showConfirm(
            'Brisanje kategorije',
            `Da li ste sigurni da zelite da obrisete kategoriju "${name}"?`,
            async () => {
                try {
                    await api.delete(`/kategorije/${id}`);
                    showToast('Kategorija uspesno obrisana', 'success');
                    this.load();
                } catch (error) {
                    showToast('Greska: ' + error.message, 'error');
                }
            }
        );
    }
};
