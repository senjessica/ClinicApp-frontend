import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import Navbar from '../../components/layout/Navbar';
import { Calendar, User, UserCheck, Stethoscope, Clock, FileText, CheckCircle2, AlertCircle } from 'lucide-react';

const PrendreRdv = () => {
    const navigate = useNavigate();

    const [specialites, setSpecialites]   = useState([]);
    const [medecins, setMedecins]         = useState([]);
    const [creneaux, setCreneaux]         = useState([]);
    const [loading, setLoading]           = useState(false);
    const [success, setSuccess]           = useState('');
    const [error, setError]               = useState('');

    const [formData, setFormData] = useState({
        specialite_id: '',
        medecin_id:    '',
        date:          '',
        heure:         '',
        motif:         '',
    });

    // Charger les spécialités au démarrage
    useEffect(() => {
        const fetchSpecialites = async () => {
            try {
                const res = await api.get('/specialites');
                setSpecialites(res.data);
            } catch (e) {
                console.error(e);
            }
        };
        fetchSpecialites();
    }, []);

    // Charger les médecins quand spécialité change
    useEffect(() => {
        if (!formData.specialite_id) return;
        const fetchMedecins = async () => {
            try {
                const res = await api.get(`/medecins/specialite/${formData.specialite_id}`);
                setMedecins(res.data);
                setFormData(f => ({ ...f, medecin_id: '', date: '', heure: '' }));
                setCreneaux([]);
            } catch (e) {
                console.error(e);
            }
        };
        fetchMedecins();
    }, [formData.specialite_id]);

    // Charger les créneaux quand médecin + date changent
    useEffect(() => {
        if (!formData.medecin_id || !formData.date) return;
        const fetchCreneaux = async () => {
            try {
                const res = await api.get(
                    `/medecins/${formData.medecin_id}/creneaux/disponibles?date=${formData.date}`
                );
                setCreneaux(res.data.creneaux || []);
                setFormData(f => ({ ...f, heure: '' }));
            } catch (e) {
                setCreneaux([]);
            }
        };
        fetchCreneaux();
    }, [formData.medecin_id, formData.date]);

    // Date minimum = aujourd'hui
    const today = new Date().toISOString().split('T')[0];

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setLoading(true);

        try {
            const res = await api.post('/rendez-vous', {
                medecin_id: formData.medecin_id,
                date:       formData.date,
                heure:      formData.heure,
                motif:      formData.motif,
            });
            setSuccess('Rendez-vous pris avec succès ! 🎉');
            setTimeout(() => navigate(`/patient/paiement/${res.data.rdv.id}`), 2000);
        } catch (err) {
            setError(err.response?.data?.message || 'Erreur lors de la prise de RDV');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <Navbar />

            <div className="flex-grow max-w-2xl mx-auto px-4 py-8 w-full">

                {/* Header */}
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-3xl p-6 mb-8 shadow-md">
                    <h1 className="text-2xl font-bold mb-1 flex items-center gap-2">
                        <Calendar className="h-6 w-6" />
                        Prendre un rendez-vous
                    </h1>
                    <p className="text-blue-100 text-sm">
                        Planifiez facilement votre consultation médicale en quelques étapes
                    </p>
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

                <div className="bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 p-6">
                    <form onSubmit={handleSubmit} className="space-y-6">

                        {/* Étape 1 — Spécialité */}
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-800 flex items-center gap-2">
                                <span className="flex items-center justify-center h-6 w-6 rounded-full bg-blue-50 text-blue-600 text-xs font-extrabold">1</span>
                                Choisir une spécialité
                            </label>
                            <div className="relative">
                                <select
                                    name="specialite_id"
                                    value={formData.specialite_id}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50/50">
                                    <option value="">-- Sélectionner une spécialité --</option>
                                    {specialites.map(s => (
                                        <option key={s.id} value={s.id}>{s.nom} ({s.prix?.toLocaleString()} FCFA)</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {/* Étape 2 — Médecin */}
                        {formData.specialite_id && (
                            <div className="space-y-2 animate-fadeIn">
                                <label className="text-sm font-bold text-slate-800 flex items-center gap-2">
                                    <span className="flex items-center justify-center h-6 w-6 rounded-full bg-blue-50 text-blue-600 text-xs font-extrabold">2</span>
                                    Choisir un médecin
                                </label>
                                {medecins.length === 0 ? (
                                    <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl text-center">
                                        <p className="text-slate-400 text-sm">
                                            Aucun médecin disponible pour cette spécialité.
                                        </p>
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-1 gap-3">
                                        {medecins.map(m => (
                                            <div
                                                key={m.id}
                                                onClick={() => setFormData(f => ({ ...f, medecin_id: m.id, date: '', heure: '' }))}
                                                className={`border rounded-2xl p-4 cursor-pointer transition-all duration-200 flex items-center gap-4
                                                    ${formData.medecin_id == m.id
                                                        ? 'border-blue-500 bg-blue-50/50 shadow-sm shadow-blue-500/5'
                                                        : 'border-slate-100 hover:border-slate-300 hover:bg-slate-50/30'
                                                    }`}>
                                                <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-blue-100 to-indigo-50 text-blue-600 flex items-center justify-center text-sm font-bold uppercase">
                                                    {m.prenom?.[0] || ''}{m.nom?.[0] || ''}
                                                </div>
                                                <div className="flex-grow">
                                                    <p className="font-bold text-slate-800 text-sm">
                                                        Dr. {m.prenom} {m.nom}
                                                    </p>
                                                    <p className="text-xs text-slate-500">
                                                        {m.specialite?.nom}
                                                    </p>
                                                </div>
                                                {formData.medecin_id == m.id && (
                                                    <UserCheck className="h-5 w-5 text-blue-600 shrink-0" />
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Étape 3 — Date */}
                        {formData.medecin_id && (
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-800 flex items-center gap-2">
                                    <span className="flex items-center justify-center h-6 w-6 rounded-full bg-blue-50 text-blue-600 text-xs font-extrabold">3</span>
                                    Choisir une date
                                </label>
                                <input
                                    type="date"
                                    name="date"
                                    value={formData.date}
                                    onChange={handleChange}
                                    min={today}
                                    required
                                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50/50"
                                />
                            </div>
                        )}

                        {/* Étape 4 — Créneau */}
                        {formData.date && (
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-800 flex items-center gap-2">
                                    <span className="flex items-center justify-center h-6 w-6 rounded-full bg-blue-50 text-blue-600 text-xs font-extrabold">4</span>
                                    Choisir un créneau
                                </label>
                                {creneaux.length === 0 ? (
                                    <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl text-center">
                                        <p className="text-slate-400 text-sm">
                                            Aucun créneau disponible pour cette date.
                                        </p>
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-4 gap-2">
                                        {creneaux.map(h => (
                                            <button
                                                key={h}
                                                type="button"
                                                onClick={() => setFormData(f => ({ ...f, heure: h }))}
                                                className={`py-2 rounded-xl text-sm font-semibold border transition-all duration-200
                                                    ${formData.heure === h
                                                        ? 'bg-blue-600 text-white border-blue-600 shadow-sm shadow-blue-500/10'
                                                        : 'bg-white text-slate-600 border-slate-200 hover:border-slate-350 hover:bg-slate-50'
                                                    }`}>
                                                {h}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Étape 5 — Motif */}
                        {formData.heure && (
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-800 flex items-center gap-2">
                                    <span className="flex items-center justify-center h-6 w-6 rounded-full bg-blue-50 text-blue-600 text-xs font-extrabold">5</span>
                                    Motif de consultation
                                </label>
                                <textarea
                                    name="motif"
                                    value={formData.motif}
                                    onChange={handleChange}
                                    rows={3}
                                    placeholder="Décrivez brièvement le motif de votre consultation (allergies, symptômes, contrôle)..."
                                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400 bg-slate-50/50"
                                />
                            </div>
                        )}

                        {/* Récapitulatif */}
                        {formData.heure && (
                            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 space-y-2 animate-fadeIn">
                                <h3 className="text-sm font-bold text-slate-800 flex items-center gap-1.5 pb-1 border-b border-slate-200/50">
                                    <FileText className="h-4 w-4 text-blue-600" />
                                    Récapitulatif de la réservation
                                </h3>
                                <div className="grid grid-cols-2 gap-2 text-xs">
                                    <div>
                                        <p className="text-slate-400">Médecin</p>
                                        <p className="font-semibold text-slate-800">
                                            Dr. {medecins.find(m => m.id == formData.medecin_id)?.prenom}{' '}
                                            {medecins.find(m => m.id == formData.medecin_id)?.nom}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-slate-400">Spécialité</p>
                                        <p className="font-semibold text-slate-800">
                                            {specialites.find(s => s.id == formData.specialite_id)?.nom}
                                        </p>
                                    </div>
                                    <div className="col-span-2 pt-1">
                                        <p className="text-slate-400">Date & Créneau</p>
                                        <p className="font-semibold text-blue-600">
                                            Le {formData.date} à {formData.heure}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Bouton */}
                        {formData.heure && (
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white py-3.5 rounded-2xl font-bold transition-all duration-300 shadow-md shadow-blue-500/10 hover:shadow-blue-500/20 active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-2">
                                <CheckCircle2 className="h-4.5 w-4.5" />
                                <span>{loading ? 'Réservation...' : 'Confirmer le rendez-vous'}</span>
                            </button>
                        )}
                    </form>
                </div>
            </div>
        </div>
    );
};

export default PrendreRdv;