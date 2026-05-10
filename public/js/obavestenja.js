// ===== OBAVESTENJA MODUL =====

const ObavestenjaModule = {
    async load() {
        try {
            const obavestenja = await api.get('/obavestenja');
            this.renderTable(obavestenja);
        } catch (error) {
            showToast('Greska pri ucitavanju obavestenja: ' + error.message, 'error');
        }
    },

    renderTable(obavestenja) {
        const tbody = document.querySelector('#obavestenja-table tbody');
        if (!tbody) return;

        if (obavestenja.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="5" class="table-empty">
                        <div class="table-empty-icon">🔔</div>
                        <div>Nema obavestenja</div>
                    </td>
                </tr>`;
            return;
        }

        tbody.innerHTML = obavestenja.map(o => {
            const datum = new Date(o.datum).toLocaleDateString('sr-RS');
            return `
                <tr>
                    <td>${o.ID_Obavestenja}</td>
                    <td><strong>${o.korisnik_ime}</strong></td>
                    <td style="max-width: 400px;">${o.poruka}</td>
                    <td>${datum}</td>
                    <td>
                        <button class="btn btn-danger btn-sm btn-icon" onclick="ObavestenjaModule.confirmDelete(${o.ID_Obavestenja})" title="Obrisi">🗑️</button>
                    </td>
                </tr>`;
        }).join('');
    },

    confirmDelete(id) {
        showConfirm(
            'Brisanje obavestenja',
            'Da li ste sigurni da zelite da obrisete ovo obavestenje?',
            async () => {
                try {
                    await api.delete(`/obavestenja/${id}`);
                    showToast('Obavestenje uspesno obrisano', 'success');
                    this.load();
                } catch (error) {
                    showToast('Greska: ' + error.message, 'error');
                }
            }
        );
    }
};
