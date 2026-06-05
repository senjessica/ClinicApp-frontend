import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import Navbar from '../../components/layout/Navbar';
import { User, Activity, ShieldAlert, Key, UserCheck, AlertCircle } from 'lucide-react';

const Register = () => {
    const [formData, setFormData] = useState({
        nom: '',
        prenom: '',
        email: '',
        password: '',
        password_confirmation: '',
        sexe: 'masculin',
        telephone: '',
        date_naissance: '',
        adresse: '',
        groupe_sanguin: '',
        electrophorese: '',
        profession: '',
        contact_urgence_nom: '',
        contact_urgence_tel: '',
        antecedents_medicaux: '',
    });

    const [error, setError]     = useState('');
    const [loading, setLoading] = useState(false);
    const { login }             = useAuth();
    const navigate              = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const res = await api.post('/patient/register', formData);
            login(res.data.patient, 'patient', res.data.token);
            navigate('/patient/dashboard');
        } catch (err) {
            const errors = err.response?.data?.errors;
            if (errors) {
                const first = Object.values(errors)[0][0];
                setError(first);
            } else {
                setError(err.response?.data?.message || 'Erreur inscription');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <Navbar />

            <div className="flex-grow flex justify-center items-center py-12 px-4">
                <div className="bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 p-8 w-full max-w-3xl">

                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
                            Créer un compte
                        </h2>
                        <p className="text-slate-500 text-sm">
                            Remplissez votre profil et votre dossier médical
                        </p>
                    </div>

                    {error && (
                        <div className="flex items-center gap-2 bg-red-50 text-red-600 border border-red-100 px-4 py-3 rounded-2xl mb-6 text-sm">
                            <AlertCircle className="h-4.5 w-4.5 shrink-0" />
                            <span>{error}</span>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-8">

                        {/* Infos personnelles */}
                        <div className="bg-slate-50/55 p-6 rounded-2xl border border-slate-100/50">
                            <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2 pb-2 border-b border-slate-100">
                                <User className="h-4.5 w-4.5 text-blue-600" />
                                <span>Informations personnelles</span>
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {[
                                    { label: 'Nom', name: 'nom', type: 'text' },
                                    { label: 'Prénom', name: 'prenom', type: 'text' },
                                    { label: 'Email', name: 'email', type: 'email' },
                                    { label: 'Téléphone', name: 'telephone', type: 'tel' },
                                    { label: 'Date de naissance', name: 'date_naissance', type: 'date' },
                                    { label: 'Adresse', name: 'adresse', type: 'text' },
                                    { label: 'Profession', name: 'profession', type: 'text' },
                                ].map((field) => (
                                    <div key={field.name}>
                                        <label className="block text-xs font-semibold text-slate-600 mb-1">
                                            {field.label}
                                        </label>
                                        <input
                                            type={field.type}
                                            name={field.name}
                                            value={formData[field.name]}
                                            onChange={handleChange}
                                            className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400 bg-white"
                                        />
                                    </div>
                                ))}

                                {/* Sexe */}
                                <div>
                                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                                        Sexe
                                    </label>
                                    <select
                                        name="sexe"
                                        value={formData.sexe}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-white">
                                        <option value="masculin">Masculin</option>
                                        <option value="feminin">Féminin</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* Infos médicales */}
                        <div className="bg-slate-50/55 p-6 rounded-2xl border border-slate-100/50">
                            <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2 pb-2 border-b border-slate-100">
                                <Activity className="h-4.5 w-4.5 text-emerald-600" />
                                <span>Informations médicales</span>
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {/* Groupe sanguin */}
                                <div>
                                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                                        Groupe sanguin
                                    </label>
                                    <select
                                        name="groupe_sanguin"
                                        value={formData.groupe_sanguin}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-white">
                                        <option value="">-- Sélectionner --</option>
                                        {['A+','A-','B+','B-','AB+','AB-','0+','0-'].map(g => (
                                            <option key={g} value={g}>{g}</option>
                                        ))}
                                    </select>
                                </div>

                                {/* Electrophorèse */}
                                <div>
                                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                                        Électrophorèse
                                    </label>
                                    <select
                                        name="electrophorese"
                                        value={formData.electrophorese}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-white">
                                        <option value="">-- Sélectionner --</option>
                                        {['AA','AS','SS','AC','SC'].map(e => (
                                            <option key={e} value={e}>{e}</option>
                                        ))}
                                    </select>
                                </div>

                                {/* Antécédents */}
                                <div className="md:col-span-2">
                                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                                        Antécédents médicaux
                                    </label>
                                    <textarea
                                        name="antecedents_medicaux"
                                        value={formData.antecedents_medicaux}
                                        onChange={handleChange}
                                        rows={3}
                                        placeholder="Allergies, maladies chroniques..."
                                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400 bg-white"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Contact urgence */}
                        <div className="bg-slate-50/55 p-6 rounded-2xl border border-slate-100/50">
                            <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2 pb-2 border-b border-slate-100">
                                <ShieldAlert className="h-4.5 w-4.5 text-amber-500" />
                                <span>Contact d'urgence</span>
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                                        Nom du proche
                                    </label>
                                    <input
                                        type="text"
                                        name="contact_urgence_nom"
                                        value={formData.contact_urgence_nom}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-white"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                                        Téléphone du proche
                                    </label>
                                    <input
                                        type="tel"
                                        name="contact_urgence_tel"
                                        value={formData.contact_urgence_tel}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-white"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Mot de passe */}
                        <div className="bg-slate-50/55 p-6 rounded-2xl border border-slate-100/50">
                            <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2 pb-2 border-b border-slate-100">
                                <Key className="h-4.5 w-4.5 text-purple-600" />
                                <span>Sécurité</span>
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                                        Mot de passe
                                    </label>
                                    <input
                                        type="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        required
                                        placeholder="••••••••"
                                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400 bg-white"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                                        Confirmer le mot de passe
                                    </label>
                                    <input
                                        type="password"
                                        name="password_confirmation"
                                        value={formData.password_confirmation}
                                        onChange={handleChange}
                                        required
                                        placeholder="••••••••"
                                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400 bg-white"
                                    />
                                </div>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white py-3.5 rounded-2xl font-bold transition-all duration-300 shadow-md shadow-blue-500/10 hover:shadow-blue-500/20 active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-2">
                            <UserCheck className="h-4.5 w-4.5" />
                            <span>{loading ? 'Inscription en cours...' : "S'inscrire"}</span>
                        </button>
                    </form>

                    <p className="text-center text-slate-500 text-sm mt-8">
                        Déjà un compte ?{' '}
                        <Link to="/login" className="text-blue-600 font-bold hover:underline">
                            Se connecter
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;