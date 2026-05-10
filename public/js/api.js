// ===== API WRAPPER =====
// Centralizovani fetch wrapper za komunikaciju sa backendom

const API_BASE = '/api';

const api = {
    // GET zahtev
    async get(endpoint) {
        try {
            const res = await fetch(`${API_BASE}${endpoint}`);
            if (!res.ok) {
                const err = await res.json();
                throw new Error(err.error || `Greska ${res.status}`);
            }
            return await res.json();
        } catch (error) {
            console.error(`GET ${endpoint}:`, error);
            throw error;
        }
    },

    // POST zahtev
    async post(endpoint, data) {
        try {
            const res = await fetch(`${API_BASE}${endpoint}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            if (!res.ok) {
                const err = await res.json();
                throw new Error(err.error || `Greska ${res.status}`);
            }
            return await res.json();
        } catch (error) {
            console.error(`POST ${endpoint}:`, error);
            throw error;
        }
    },

    // PUT zahtev
    async put(endpoint, data) {
        try {
            const res = await fetch(`${API_BASE}${endpoint}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            if (!res.ok) {
                const err = await res.json();
                throw new Error(err.error || `Greska ${res.status}`);
            }
            return await res.json();
        } catch (error) {
            console.error(`PUT ${endpoint}:`, error);
            throw error;
        }
    },

    // DELETE zahtev
    async delete(endpoint) {
        try {
            const res = await fetch(`${API_BASE}${endpoint}`, {
                method: 'DELETE'
            });
            if (!res.ok) {
                const err = await res.json();
                throw new Error(err.error || `Greska ${res.status}`);
            }
            return await res.json();
        } catch (error) {
            console.error(`DELETE ${endpoint}:`, error);
            throw error;
        }
    }
};
