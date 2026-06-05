import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import Navbar from '../../components/layout/Navbar';
import { User, Activity, Edit2, ShieldAlert, CheckCircle2, AlertCircle, Phone, MapPin, Briefcase } from 'lucide-react';

const ProfilPatient = () => {
    const { user, login, role } = useAuth();
    const [editing, setEditing] = useState(false);
    const [success, setSuccess] = useState('');
    const [error, setError]     = useState('');
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        nom:                  user?.nom || '',
        prenom:               user?.prenom || '',
        telephone:            user?.telephone || '',
        adresse:              user?.adresse || '',
        profession:           user?.profession || '',
        contact_urgence_nom:  user?.contact_urgence_nom || '',
        contact_urgence_tel:  user?.contact_urgence_tel || '',
        antecedents_medicaux: user?.antecedents_medicaux || '',
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');

        try {
            const res = await api.put('/patient/profil', formData);
            login(res.data.patient, role, localStorage.getItem('token'));
            setSuccess('Profil mis à jour avec succès !');
            setEditing(false);
        } catch (err) {
            setError(err.response?.data?.message || 'Erreur mise à jour');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <Navbar />

            <div className="flex-grow max-w-3xl mx-auto px-4 py-8 w-full">

                {/* Header */}
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-3xl p-6 mb-8 flex items-center gap-4 shadow-md">
                    <div className="h-16 w-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center text-3xl text-white font-extrabold uppercase border border-white/10">
                        {user?.prenom?.[0] || ''}{user?.nom?.[0] || ''}
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold">
                            {user?.prenom} {user?.nom}
                        </h1>
                        <p className="text-blue-100 text-sm">{user?.email}</p>
                        <p className="text-blue-200 text-xs mt-0.5 bg-white/10 px-2 py-0.5 rounded-lg inline-block">
                            Réf : {user?.reference_pat}
                        </p>
                    </div>
                </div>

                {/* Messages */}
                {success && (
                    <div className="flex items-center gap-2 bg-emerald-50 text-emerald-700 border border-emerald-100 px-4 py-3 rounded-2xl mb-6 text-sm">
                        <CheckCircle2 className="h-4.5 w-4.5 shrink-0" />
                        <span>{success}</span>
                    </div>
                )}
                {error && (
                    <div className="flex items-center gap-2 bg-rose-50 text-rose-700 border border-rose-100 px-4 py-3 rounded-2xl mb-6 text-sm">
                        <AlertCircle className="h-4.5 w-4.5 shrink-0" />
                        <span>{error}</span>
                    </div>
                )}

                {/* Infos médicales fixes */}
                <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 mb-6">
                    <h2 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2 pb-2 border-b border-slate-100">
                        <Activity className="h-4.5 w-4.5 text-emerald-600" />
                        Informations médicales
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100/50">
                            <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wide">Groupe sanguin</p>
                            <p className="text-base font-extrabold text-rose-600 mt-0.5">
                                {user?.groupe_sanguin || '—'}
                            </p>
                        </div>
                        <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100/50">
                            <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wide">Électrophorèse</p>
                            <p className="text-base font-extrabold text-blue-600 mt-0.5">
                                {user?.electrophorese || '—'}
                            </p>
                        </div>
                        <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100/50">
                            <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wide">Date de naissance</p>
                            <p className="text-sm font-bold text-slate-800 mt-0.5">
                                {user?.date_naissance || '—'}
                            </p>
                        </div>
                        <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100/50">
                            <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wide">Sexe</p>
                            <p className="text-sm font-bold text-slate-850 mt-0.5 capitalize">
                                {user?.sexe || '—'}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Formulaire éditable */}
                <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
                    <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-100">
                        <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                            <User className="h-4.5 w-4.5 text-blue-600" />
                            Informations personnelles
                        </h2>
                        {!editing && (
                            <button
                                onClick={() => setEditing(true)}
                                className="flex items-center gap-1 text-blue-600 hover:text-blue-700 text-sm font-bold transition-all">
                                <Edit2 className="h-3.5 w-3.5" />
                                <span>Modifier</span>
                            </button>
                        )}
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {[
                                { label: 'Nom', name: 'nom' },
                                { label: 'Prénom', name: 'prenom' },
                                { label: 'Téléphone', name: 'telephone' },
                                { label: 'Adresse', name: 'adresse' },
                                { label: 'Profession', name: 'profession' },
                                { label: 'Contact urgence (nom)', name: 'contact_urgence_nom' },
                                { label: 'Contact urgence (tél)', name: 'contact_urgence_tel' },
                            ].map((field) => (
                                <div key={field.name}>
                                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                                        {field.label}
                                    </label>
                                    <input
                                        type="text"
                                        name={field.name}
                                        value={formData[field.name]}
                                        onChange={handleChange}
                                        disabled={!editing}
                                        className={`w-full px-4 py-2 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all
                                            ${editing ? 'border-slate-200 bg-white text-slate-800' : 'border-slate-100/50 bg-slate-50/50 text-slate-500 cursor-not-allowed'}`}
                                    />
                                </div>
                            ))}
                        </div>

                        {/* Antécédents */}
                        <div>
                            <label className="block text-xs font-semibold text-slate-600 mb-1">
                                Antécédents médicaux
                            </label>
                            <textarea
                                name="antecedents_medicaux"
                                value={formData.antecedents_medicaux}
                                onChange={handleChange}
                                disabled={!editing}
                                rows={3}
                                className={`w-full px-4 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all
                                    ${editing ? 'border-slate-200 bg-white text-slate-800' : 'border-slate-100/50 bg-slate-50/50 text-slate-500 cursor-not-allowed'}`}
                            />
                        </div>

                        {editing && (
                            <div className="flex gap-3 pt-2">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white py-2.5 rounded-xl font-bold transition-all shadow-md active:scale-[0.98] disabled:opacity-50">
                                    {loading ? 'Enregistrement...' : 'Enregistrer les modifications'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setEditing(false);
                                        // Reset form values on cancel
                                        setFormData({
                                            nom:                  user?.nom || '',
                                            prenom:               user?.prenom || '',
                                            telephone:            user?.telephone || '',
                                            adresse:              user?.adresse || '',
                                            profession:           user?.profession || '',
                                            contact_urgence_nom:  user?.contact_urgence_nom || '',
                                            contact_urgence_tel:  user?.contact_urgence_tel || '',
                                            antecedents_medicaux: user?.antecedents_medicaux || '',
                                        });
                                    }}
                                    className="flex-1 bg-slate-100 text-slate-700 hover:bg-slate-200 py-2.5 rounded-xl font-bold transition-all active:scale-[0.98]">
                                    Annuler
                                </button>
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ProfilPatient;