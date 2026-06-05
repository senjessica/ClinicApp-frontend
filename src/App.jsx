import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

// Pages publiques
import Accueil from './pages/public/Accueil';
import Login from './pages/public/Login';
import Register from './pages/public/Register';

// Pages patient
import PatientDashboard from './pages/patient/Dashboard';
import PrendreRdv from './pages/patient/PrendreRdv';
import MesRendezVous from './pages/patient/MesRendezVous';
import ProfilPatient from './pages/patient/profil';
import Paiement from './pages/patient/paiement';

// Pages médecin
import MedecinDashboard from './pages/medecin/Dashboard';

// Pages admin
import AdminDashboard from './pages/admin/Dashboard';
import GererMedecins from './pages/admin/GererMedecins';
import GererSpecialites from './pages/admin/GererSpecialites';
import GererPatients from './pages/admin/GererPatients';
import GererCreneaux from './pages/admin/GererCreneaux';
import GererSecretaires from './pages/admin/GererSecretaires';

//Pages Secretaire
import SecretaireDashboard from './pages/secretaire/Dashboard';

// Route protégée
const PrivateRoute = ({ children, allowedRoles }) => {
    const { user, role, loading } = useAuth();

    if (loading) return <div>Chargement...</div>;
    if (!user) return <Navigate to="/login" />;
    if (!allowedRoles.includes(role)) return <Navigate to="/" />;

    return children;
};

function App() {
    return (
        <Routes>
            {/* Routes publiques */}
            <Route path="/" element={<Accueil />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Routes Patient */}
            <Route path="/patient/dashboard" element={
                <PrivateRoute allowedRoles={['patient']}>
                    <PatientDashboard />
                </PrivateRoute>
            } />
            <Route path="/patient/rendez-vous" element={
                <PrivateRoute allowedRoles={['patient']}>
                    <PrendreRdv />
                </PrivateRoute>
            } />
            <Route path="/patient/mes-rdv" element={
                <PrivateRoute allowedRoles={['patient']}>
                    <MesRendezVous />
                </PrivateRoute>
            } />
            <Route path="/patient/profil" element={
                <PrivateRoute allowedRoles={['patient']}>
                    <ProfilPatient />
                </PrivateRoute>
            } />

            <Route path="/patient/paiement/:rdv_id" element={
                <PrivateRoute allowedRoles={['patient']}>
                    <Paiement />
                </PrivateRoute>
            } />

            {/* Routes Médecin */}
            <Route path="/medecin/dashboard" element={
                <PrivateRoute allowedRoles={['medecin']}>
                    <MedecinDashboard />
                </PrivateRoute>
            } />

            {/* Routes Admin */}
            <Route path="/admin/dashboard" element={
                <PrivateRoute allowedRoles={['admin']}>
                    <AdminDashboard />
                </PrivateRoute>
            } />
            <Route path="/admin/medecins" element={
                <PrivateRoute allowedRoles={['admin']}>
                    <GererMedecins />
                </PrivateRoute>
            } />
            <Route path="/admin/specialites" element={
                <PrivateRoute allowedRoles={['admin']}>
                    <GererSpecialites />
                </PrivateRoute>
            } />

            <Route path="/admin/patients" element={
                <PrivateRoute allowedRoles={['admin']}>
                    <GererPatients />
                </PrivateRoute>
            } />
            <Route path="/admin/creneaux" element={
                <PrivateRoute allowedRoles={['admin']}>
                    <GererCreneaux />
                </PrivateRoute>
            } />
            <Route path="/admin/secretaires" element={
                <PrivateRoute allowedRoles={['admin']}>
                    <GererSecretaires />
                </PrivateRoute>
            } />
            {/*Routes pour secretaire*/}
            <Route path="/secretaire/dashboard" element={
                <PrivateRoute allowedRoles={['secretaire']}>
                    <SecretaireDashboard />
                </PrivateRoute>
            } />

        </Routes>
    );
}

export default App;