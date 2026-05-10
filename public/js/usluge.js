// ===== USLUGE MODUL =====

const UslugeModule = {
    async load() {
        try {
            const usluge = await api.get('/usluge');
            this.renderTable(usluge);
        } catch (error) {
            showToast('Greska pri ucitavanju usluga: ' + error.message, 'error');
        }
    },

    renderTable(usluge) {
        const tbody = document.querySelector('#usluge-table tbody');
        if (!tbody) return;

        if (usluge.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="4" class="table-empty">
                        <div class="table-empty-icon">🔧</div>
                        <div>Nema usluga u bazi</div>
                    </td>
                </tr>`;
            return;
        }

        tbody.innerHTML = usluge.map(u => `
            <tr>
                <td>${u.ID_Usluge}</td>
                <td><strong>${u.naziv}</strong></td>
                <td><span class="price">${parseFloat(u.cena).toFixed(2)}</span></td>
                <td>
                    <div class="btn-group">
                        <button class="btn btn-secondary btn-sm btn-icon" onclick="UslugeModule.edit(${u.ID_Usluge})" title="Izmeni">✏️</button>
                        <button class="btn btn-danger btn-sm btn-icon" onclick="UslugeModule.confirmDelete(${u.ID_Usluge}, '${u.naziv}')" title="Obrisi">🗑️</button>
                    </div>
                </td>
            </tr>
        `).join('');
    },

    openForm(data = null) {
        const isEdit = data !== null;
        const modalHtml = `
            <div class="modal-header">
                <h3>${isEdit ? 'Izmeni Uslugu' : 'Dodaj Uslugu'}</h3>
                <button class="modal-close" onclick="closeModal()">✕</button>
            </div>
            <div class="modal-body">
                <input type="hidden" id="form-usluga-id" value="${isEdit ? data.ID_Usluge : ''}">
                <div class="form-group">
                    <label class="form-label">Naziv usluge</label>
                    <input type="text" class="form-control" id="form-usluga-naziv" placeholder="Naziv usluge" value="${isEdit ? data.naziv : ''}" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Cena (€)</label>
                    <input type="number" class="form-control" id="form-usluga-cena" placeholder="0.00" step="0.01" value="${isEdit ? data.cena : ''}" min="0" required>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn btn-secondary" onclick="closeModal()">Otkaži</button>
                <button class="btn btn-primary" onclick="UslugeModule.save()">
                    ${isEdit ? '💾 Sačuvaj' : '➕ Dodaj'}
                </button>
            </div>`;
        openModal(modalHtml);
    },

    async edit(id) {
        try {
            const data = await api.get(`/usluge/${id}`);
            this.openForm(data);
        } catch (error) {
            showToast('Greska: ' + error.message, 'error');
        }
    },

    async save() {
        const id = document.getElementById('form-usluga-id').value;
        const data = {
            naziv: document.getElementById('form-usluga-naziv').value.trim(),
            cena: parseFloat(document.getElementById('form-usluga-cena').value)
        };

        if (!data.naziv || isNaN(data.cena)) {
            showToast('Popunite sva obavezna polja', 'error');
            return;
        }

        try {
            if (id) {
                await api.put(`/usluge/${id}`, data);
                showToast('Usluga uspesno azurirana', 'success');
            } else {
                await api.post('/usluge', data);
                showToast('Usluga uspesno dodata', 'success');
            }
            closeModal();
            this.load();
        } catch (error) {
            showToast('Greska: ' + error.message, 'error');
        }
    },

    confirmDelete(id, name) {
        showConfirm(
            'Brisanje usluge',
            `Da li ste sigurni da zelite da obrisete uslugu "${name}"?`,
            async () => {
                try {
                    await api.delete(`/usluge/${id}`);
                    showToast('Usluga uspesno obrisana', 'success');
                    this.load();
                } catch (error) {
                    showToast('Greska: ' + error.message, 'error');
                }
            }
        );
    }
};
