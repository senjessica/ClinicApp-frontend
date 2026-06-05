import axios from 'axios';

// --- MOCK DATABASE FALLBACK ENGINE ---
const seedMockData = () => {
    if (localStorage.getItem('mock_seeded_v2')) return;

    const specialites = [
        { id: 1, nom: 'Cardiologie', description: 'Consultations cardiaques et ECG', prix: 15000 },
        { id: 2, nom: 'Pédiatrie', description: 'Santé et soins pour nourrissons et enfants', prix: 10000 },
        { id: 3, nom: 'Gynécologie', description: 'Suivi de grossesse et gynécologie médicale', prix: 12000 },
        { id: 4, nom: 'Ophtalmologie', description: 'Bilan de vision et chirurgie oculaire', prix: 10000 },
        { id: 5, nom: 'Médecine Générale', description: 'Soins de santé primaires et prévention', prix: 5000 },
    ];

    const medecins = [
        { id: 1, nom: 'Dubois', prenom: 'Marc', email: 'marc.dubois@clinic.com', telephone: '+225 01020304', specialite_id: 1, specialite: specialites[0], reference_med: 'MED-10101-D' },
        { id: 2, nom: 'Koné', prenom: 'Sarah', email: 'sarah.kone@clinic.com', telephone: '+225 05060708', specialite_id: 2, specialite: specialites[1], reference_med: 'MED-10102-K' },
        { id: 3, nom: 'Yao', prenom: 'Jean-Pierre', email: 'jp.yao@clinic.com', telephone: '+225 09101112', specialite_id: 5, specialite: specialites[4], reference_med: 'MED-10103-Y' },
    ];

    const patients = [
        { id: 1, nom: 'Diop', prenom: 'Mariam', email: 'mariam.diop@gmail.com', telephone: '+225 01020304', sexe: 'féminin', date_naissance: '1995-04-12', adresse: 'Cocody Mermoz', profession: 'Enseignante', groupe_sanguin: 'O+', electrophorese: 'AA', antecedents_medicaux: 'Allergie à la pénicilline', reference_pat: 'PAT-950412-M', contact_urgence_nom: 'Diop Amadou', contact_urgence_tel: '+225 07080910' },
        { id: 2, nom: 'Kouamé', prenom: 'Koffi', email: 'koffi.kouame@gmail.com', telephone: '+225 07080901', sexe: 'masculin', date_naissance: '1988-11-20', adresse: 'Yopougon Selmer', profession: 'Ingénieur', groupe_sanguin: 'A+', electrophorese: 'AS', antecedents_medicaux: 'Asthme léger', reference_pat: 'PAT-881120-K', contact_urgence_nom: 'Kouamé Alice', contact_urgence_tel: '+225 01020304' },
    ];

    const secretaires = [
        { id: 1, nom: 'Dubois', prenom: 'Sophie', email: 'sophie.dubois@clinic.com', telephone: '+225 07080902' },
    ];

    const creneaux = [
        { id: 1, medecin_id: 1, jour: 'lundi', heure_debut: '08:00', heure_fin: '12:00', disponible: true },
        { id: 2, medecin_id: 1, jour: 'mardi', heure_debut: '14:00', heure_fin: '18:00', disponible: true },
        { id: 3, medecin_id: 2, jour: 'mercredi', heure_debut: '09:00', heure_fin: '13:00', disponible: true },
        { id: 4, medecin_id: 2, jour: 'jeudi', heure_debut: '08:00', heure_fin: '12:00', disponible: true },
        { id: 5, medecin_id: 3, jour: 'lundi', heure_debut: '08:00', heure_fin: '12:00', disponible: true },
        { id: 6, medecin_id: 3, jour: 'vendredi', heure_debut: '14:00', heure_fin: '18:00', disponible: true },
    ];

    const rdv = [
        { 
            id: 1, 
            reference_rdv: 'RDV-10294-A', 
            patient_id: 1, 
            patient: patients[0],
            medecin_id: 2, 
            medecin: medecins[1],
            specialite_medecin: specialites[1], 
            appointment_date: '2026-06-10', 
            appointment_heure: '09:00', 
            statut: 'confirme', 
            motif: 'Visite de contrôle annuelle pour mon enfant.', 
            frais_consultation: 10000, 
            paye: true 
        },
        { 
            id: 2, 
            reference_rdv: 'RDV-10295-B', 
            patient_id: 2, 
            patient: patients[1],
            medecin_id: 1, 
            medecin: medecins[0],
            specialite_medecin: specialites[0], 
            appointment_date: '2026-06-12', 
            appointment_heure: '10:00', 
            statut: 'attente', 
            motif: 'Douleurs thoraciques légères lors de l\'effort.', 
            frais_consultation: 15000, 
            paye: false 
        }
    ];

    localStorage.setItem('mock_specialites', JSON.stringify(specialites));
    localStorage.setItem('mock_medecins', JSON.stringify(medecins));
    localStorage.setItem('mock_patients', JSON.stringify(patients));
    localStorage.setItem('mock_secretaires', JSON.stringify(secretaires));
    localStorage.setItem('mock_creneaux', JSON.stringify(creneaux));
    localStorage.setItem('mock_rendez_vous', JSON.stringify(rdv));
    localStorage.setItem('mock_seeded_v2', 'true');
};

const handleMockRequest = (config) => {
    seedMockData();
    const url = config.url || '';
    const method = (config.method || 'get').toLowerCase();
    
    let parsedData = null;
    if (config.data) {
        try {
            parsedData = typeof config.data === 'string' ? JSON.parse(config.data) : config.data;
        } catch (e) {
            parsedData = config.data;
        }
    }

    const getItems = (key) => JSON.parse(localStorage.getItem(key)) || [];
    const setItems = (key, val) => localStorage.setItem(key, JSON.stringify(val));

    // Get path from url
    let path = url;
    if (url.startsWith('http')) {
        path = url.replace('http://127.0.0.1:8080/api', '');
    }
    if (!path.startsWith('/')) {
        path = '/' + path;
    }
    // Remove query parameters from path for matching
    const pathNoQuery = path.split('?')[0];

    console.warn(`[Mock API Offline Fallback] Interacting with: ${method.toUpperCase()} ${pathNoQuery}`, parsedData);

    let responseData = null;

    // 1. Authentication mocks
    if (pathNoQuery === '/patient/login' && method === 'post') {
        const patients = getItems('mock_patients');
        const user = patients.find(p => p.email === parsedData.email) || patients[0];
        responseData = { patient: user, token: 'mock-token-patient' };
    } else if (pathNoQuery === '/medecin/login' && method === 'post') {
        const medecins = getItems('mock_medecins');
        const user = medecins.find(m => m.email === parsedData.email) || medecins[0];
        responseData = { medecin: user, token: 'mock-token-medecin' };
    } else if (pathNoQuery === '/secretaire/login' && method === 'post') {
        const secretaires = getItems('mock_secretaires');
        const user = secretaires.find(s => s.email === parsedData.email) || secretaires[0];
        responseData = { secretaire: user, token: 'mock-token-secretaire' };
    } else if (pathNoQuery === '/admin/login' && method === 'post') {
        responseData = { 
            admin: { id: 99, nom: 'Super', prenom: 'Admin', email: parsedData.email || 'admin@clinic.com' }, 
            token: 'mock-token-admin' 
        };
    } else if (pathNoQuery === '/patient/register' && method === 'post') {
        const patients = getItems('mock_patients');
        const newPatient = {
            id: Date.now(),
            ...parsedData,
            reference_pat: `PAT-${Date.now()}`,
            sexe: parsedData.sexe || 'non-precise',
        };
        patients.push(newPatient);
        setItems('mock_patients', patients);
        responseData = { patient: newPatient, token: 'mock-token-patient' };
    } else if (pathNoQuery.endsWith('/logout') && method === 'post') {
        responseData = { message: 'Déconnecté avec succès' };
    }

    // 2. Specialites mocks
    else if (pathNoQuery === '/specialites' && method === 'get') {
        responseData = getItems('mock_specialites');
    } else if (pathNoQuery === '/admin/specialites' && method === 'post') {
        const specialites = getItems('mock_specialites');
        const newSpec = { id: Date.now(), ...parsedData, prix: Number(parsedData.prix || 5000) };
        specialites.push(newSpec);
        setItems('mock_specialites', specialites);
        responseData = newSpec;
    } else if (pathNoQuery.startsWith('/admin/specialites/') && method === 'put') {
        const id = Number(pathNoQuery.split('/').pop());
        const specialites = getItems('mock_specialites');
        const idx = specialites.findIndex(s => s.id === id);
        if (idx !== -1) {
            specialites[idx] = { ...specialites[idx], ...parsedData, prix: Number(parsedData.prix || 5000) };
            setItems('mock_specialites', specialites);
            responseData = specialites[idx];
        }
    } else if (pathNoQuery.startsWith('/admin/specialites/') && method === 'delete') {
        const id = Number(pathNoQuery.split('/').pop());
        let specialites = getItems('mock_specialites');
        specialites = specialites.filter(s => s.id !== id);
        setItems('mock_specialites', specialites);
        responseData = { message: 'Spécialité supprimée' };
    }

    // 3. Medecins Mocks
    else if (pathNoQuery === '/medecins' && method === 'get') {
        const medecins = getItems('mock_medecins');
        const specialites = getItems('mock_specialites');
        responseData = medecins.map(m => ({
            ...m,
            specialite: specialites.find(s => s.id === Number(m.specialite_id))
        }));
    } else if (pathNoQuery.startsWith('/medecins/specialite/') && method === 'get') {
        const specId = Number(pathNoQuery.split('/').pop());
        const medecins = getItems('mock_medecins');
        const specialites = getItems('mock_specialites');
        responseData = medecins
            .filter(m => Number(m.specialite_id) === specId)
            .map(m => ({
                ...m,
                specialite: specialites.find(s => s.id === specId)
            }));
    } else if (pathNoQuery === '/admin/medecins' && method === 'post') {
        const medecins = getItems('mock_medecins');
        const specialites = getItems('mock_specialites');
        const newMed = { 
            id: Date.now(), 
            ...parsedData, 
            reference_med: `MED-${Date.now().toString().slice(-6)}`,
            specialite: specialites.find(s => s.id === Number(parsedData.specialite_id)) 
        };
        medecins.push(newMed);
        setItems('mock_medecins', medecins);
        responseData = newMed;
    } else if (pathNoQuery.startsWith('/admin/medecins/') && method === 'put') {
        const id = Number(pathNoQuery.split('/').pop());
        const medecins = getItems('mock_medecins');
        const specialites = getItems('mock_specialites');
        const idx = medecins.findIndex(m => m.id === id);
        if (idx !== -1) {
            medecins[idx] = { 
                ...medecins[idx], 
                ...parsedData,
                specialite: specialites.find(s => s.id === Number(parsedData.specialite_id))
            };
            setItems('mock_medecins', medecins);
            responseData = medecins[idx];
        }
    } else if (pathNoQuery.startsWith('/admin/medecins/') && method === 'delete') {
        const id = Number(pathNoQuery.split('/').pop());
        let medecins = getItems('mock_medecins');
        medecins = medecins.filter(m => m.id !== id);
        setItems('mock_medecins', medecins);
        responseData = { message: 'Médecin supprimé' };
    }

    // 4. Patients Mocks
    else if (pathNoQuery === '/admin/patients' && method === 'get') {
        responseData = getItems('mock_patients');
    } else if (pathNoQuery === '/patient/profil' && method === 'put') {
        const userStr = localStorage.getItem('user');
        const user = userStr ? JSON.parse(userStr) : { id: 1 };
        const patients = getItems('mock_patients');
        const idx = patients.findIndex(p => p.id === user.id);
        if (idx !== -1) {
            patients[idx] = { ...patients[idx], ...parsedData };
            setItems('mock_patients', patients);
            localStorage.setItem('user', JSON.stringify(patients[idx]));
            responseData = patients[idx];
        } else {
            responseData = { ...user, ...parsedData };
        }
    } else if (pathNoQuery.startsWith('/admin/patients/') && method === 'delete') {
        const id = Number(pathNoQuery.split('/').pop());
        let patients = getItems('mock_patients');
        patients = patients.filter(p => p.id !== id);
        setItems('mock_patients', patients);
        responseData = { message: 'Patient supprimé' };
    }

    // 5. Secretaires Mocks
    else if (pathNoQuery === '/admin/secretaires' && method === 'get') {
        responseData = getItems('mock_secretaires');
    } else if (pathNoQuery === '/admin/secretaires' && method === 'post') {
        const secretaires = getItems('mock_secretaires');
        const newSec = { id: Date.now(), ...parsedData };
        secretaires.push(newSec);
        setItems('mock_secretaires', secretaires);
        responseData = newSec;
    } else if (pathNoQuery.startsWith('/admin/secretaires/') && method === 'put') {
        const id = Number(pathNoQuery.split('/').pop());
        const secretaires = getItems('mock_secretaires');
        const idx = secretaires.findIndex(s => s.id === id);
        if (idx !== -1) {
            secretaires[idx] = { ...secretaires[idx], ...parsedData };
            setItems('mock_secretaires', secretaires);
            responseData = secretaires[idx];
        }
    } else if (pathNoQuery.startsWith('/admin/secretaires/') && method === 'delete') {
        const id = Number(pathNoQuery.split('/').pop());
        let secretaires = getItems('mock_secretaires');
        secretaires = secretaires.filter(s => s.id !== id);
        setItems('mock_secretaires', secretaires);
        responseData = { message: 'Secrétaire supprimée' };
    }

    // 6. Creneaux Mocks
    else if (pathNoQuery.match(/\/medecins\/\d+\/creneaux$/) && method === 'get') {
        const medecinId = Number(pathNoQuery.split('/')[2]);
        const creneaux = getItems('mock_creneaux');
        responseData = creneaux.filter(c => Number(c.medecin_id) === medecinId);
    } else if (pathNoQuery.match(/\/medecins\/\d+\/creneaux\/disponibles/) && method === 'get') {
        const medecinId = Number(pathNoQuery.split('/')[2]);
        const creneaux = getItems('mock_creneaux');
        const rdvs = getItems('mock_rendez_vous');
        const queryParams = new URLSearchParams(path.split('?')[1] || '');
        const dateQuery = queryParams.get('date') || '';
        
        const medecinCreneaux = creneaux.filter(c => Number(c.medecin_id) === medecinId);
        const bookedHours = rdvs
            .filter(r => Number(r.medecin_id) === medecinId && r.appointment_date === dateQuery && r.statut !== 'annule')
            .map(r => r.appointment_heure);

        const availableSlots = [];
        medecinCreneaux.forEach(c => {
            let hour = parseInt(c.heure_debut.split(':')[0]);
            const endHour = parseInt(c.heure_fin.split(':')[0]);
            while (hour < endHour) {
                const formattedHour = `${String(hour).padStart(2, '0')}:00`;
                if (!bookedHours.includes(formattedHour)) {
                    availableSlots.push({
                        id: `${c.id}-${formattedHour}`,
                        heure: formattedHour,
                        disponible: true
                    });
                }
                hour++;
            }
        });

        responseData = { creneaux: availableSlots };
    } else if (pathNoQuery === '/admin/creneaux/recurrent' && method === 'post') {
        const creneaux = getItems('mock_creneaux');
        const newCreneau = { id: Date.now(), ...parsedData, disponible: true };
        creneaux.push(newCreneau);
        setItems('mock_creneaux', creneaux);
        responseData = newCreneau;
    } else if (pathNoQuery.startsWith('/admin/creneaux/') && method === 'delete') {
        const id = Number(pathNoQuery.split('/').pop());
        let creneaux = getItems('mock_creneaux');
        creneaux = creneaux.filter(c => c.id !== id);
        setItems('mock_creneaux', creneaux);
        responseData = { message: 'Créneau supprimé' };
    }

    // 7. Rendez-vous & Paiements Mocks
    else if (pathNoQuery === '/rendez-vous/mes-rdv' && method === 'get') {
        const rdvs = getItems('mock_rendez_vous');
        const userStr = localStorage.getItem('user');
        const user = userStr ? JSON.parse(userStr) : { id: 1 };
        responseData = rdvs.filter(r => r.patient_id === user.id);
    } else if (pathNoQuery === '/medecin/mes-rdv' && method === 'get') {
        const rdvs = getItems('mock_rendez_vous');
        const userStr = localStorage.getItem('user');
        const user = userStr ? JSON.parse(userStr) : { id: 1 };
        responseData = rdvs.filter(r => r.medecin_id === user.id);
    } else if (pathNoQuery === '/admin/rendez-vous' && method === 'get') {
        responseData = getItems('mock_rendez_vous');
    } else if (pathNoQuery === '/rendez-vous' && method === 'post') {
        const rdvs = getItems('mock_rendez_vous');
        const medecins = getItems('mock_medecins');
        const specialites = getItems('mock_specialites');
        const patients = getItems('mock_patients');
        
        const userStr = localStorage.getItem('user');
        const user = userStr ? JSON.parse(userStr) : { id: 1, prenom: 'Mariam', nom: 'Diop' };
        
        const medecin = medecins.find(m => m.id === Number(parsedData.medecin_id));
        const specialite = specialites.find(s => s.id === Number(parsedData.specialite_id));

        const newRdv = {
            id: Date.now(),
            reference_rdv: `RDV-${Math.floor(10000 + Math.random() * 90000)}-Z`,
            patient_id: user.id,
            patient: patients.find(p => p.id === user.id) || user,
            medecin_id: Number(parsedData.medecin_id),
            medecin: medecin,
            specialite_medecin: specialite,
            appointment_date: parsedData.date,
            appointment_heure: parsedData.heure,
            statut: 'attente',
            motif: parsedData.motif || '',
            frais_consultation: specialite ? specialite.prix : 5000,
            paye: false
        };
        rdvs.push(newRdv);
        setItems('mock_rendez_vous', rdvs);
        responseData = { rdv: newRdv };
    } else if (pathNoQuery.match(/\/rendez-vous\/\d+\/confirmer$/) && method === 'put') {
        const id = Number(pathNoQuery.split('/')[2]);
        const rdvs = getItems('mock_rendez_vous');
        const idx = rdvs.findIndex(r => r.id === id);
        if (idx !== -1) {
            rdvs[idx].statut = 'confirme';
            setItems('mock_rendez_vous', rdvs);
            responseData = rdvs[idx];
        }
    } else if (pathNoQuery.match(/\/rendez-vous\/\d+\/annuler$/) && method === 'put') {
        const id = Number(pathNoQuery.split('/')[2]);
        const rdvs = getItems('mock_rendez_vous');
        const idx = rdvs.findIndex(r => r.id === id);
        if (idx !== -1) {
            rdvs[idx].statut = 'annule';
            setItems('mock_rendez_vous', rdvs);
            responseData = rdvs[idx];
        }
    } else if (pathNoQuery === '/paiements/initier' && method === 'post') {
        const rdvs = getItems('mock_rendez_vous');
        const rdvId = Number(parsedData.rendez_vous_id || parsedData.rendezvous_id);
        const idx = rdvs.findIndex(r => r.id === rdvId);
        if (idx !== -1) {
            rdvs[idx].paye = true;
            rdvs[idx].statut = 'confirme';
            setItems('mock_rendez_vous', rdvs);
        }
        responseData = { 
            status: 'success', 
            message: 'Paiement initié', 
            url: `/patient/mes-rendezvous?success=true`
        };
    }

    // 8. Admin Dashboard statistics
    else if (pathNoQuery === '/admin/dashboard' && method === 'get') {
        const patients = getItems('mock_patients');
        const medecins = getItems('mock_medecins');
        const rdvs = getItems('mock_rendez_vous');
        
        const total_patients = patients.length;
        const total_medecins = medecins.length;
        const total_rdv = rdvs.length;
        
        const total_paiements = rdvs
            .filter(r => r.paye)
            .reduce((sum, r) => sum + (r.frais_consultation || 5000), 0);

        const rdv_en_attente = rdvs.filter(r => r.statut === 'attente').length;
        const rdv_confirmes = rdvs.filter(r => r.statut === 'confirme').length;
        const rdv_annules = rdvs.filter(r => r.statut === 'annule').length;

        responseData = {
            total_patients,
            total_medecins,
            total_rdv,
            total_paiements,
            rdv_en_attente,
            rdv_confirmes,
            rdv_annules
        };
    }

    // Fallback if endpoint is unknown
    else {
        responseData = {};
    }

    // Return a mocked axios response structure
    return Promise.resolve({
        data: responseData,
        status: 200,
        statusText: 'OK',
        headers: {},
        config: config
    });
};

const api = axios.create({
    baseURL: 'http://127.0.0.1:8080/api',
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    }
});

// Ajouter le token automatiquement à chaque requête
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Gérer les erreurs globalement
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        // En cas de panne de réseau (backend déconnecté)
        const isNetworkError = !error.response || error.code === 'ERR_NETWORK' || error.message.includes('Network Error');
        if (isNetworkError) {
            try {
                return await handleMockRequest(error.config);
            } catch (mockErr) {
                console.error('Mock fallback engine error:', mockErr);
            }
        }

        if (error.response?.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            localStorage.removeItem('role');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export default api;