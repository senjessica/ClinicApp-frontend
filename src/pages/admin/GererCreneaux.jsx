import { useState, useEffect } from 'react';
import api from '../../services/api';
import Navbar from '../../components/layout/Navbar';
import { 
    Clock, 
    Calendar, 
    Stethoscope, 
    Plus, 
    X, 
    Trash2, 
    User, 
    AlertCircle, 
    CheckCircle2,
    ChevronRight,
    Play
} from 'lucide-react';

const GererCreneaux = () => {
    const [medecins, setMedecins]       = useState([]);
    const [creneaux, setCreneaux]       = useState([]);
    const [loading, setLoading]         = useState(false);
    const [success, setSuccess]         = useState('');
    const [error, setError]             = useState('');
    const [showForm, setShowForm]       = useState(false);
    const [medecinSelec, setMedecinSelec] = useState('');

    const [formData, setFormData] = useState({
        medecin_id:  '',
        jour:        'lundi',
        heure_debut: '08:00',
        heure_fin:   '12:00',
    });

    const jours = [
        'lundi', 'mardi', 'mercredi',
        'jeudi', 'vendredi', 'samedi'
    ];

    const fetchMedecins = async () => {
        try {
            const res = await api.get('/medecins');
            setMedecins(res.data);
        } catch (e) {
            console.error(e);
        }
    };

    const fetchCreneaux = async (medecin_id) => {
        if (!medecin_id) return;
        setLoading(true);
        try {
            const res = await api.get(`/medecins/${medecin_id}/creneaux`);
            setCreneaux(res.data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMedecins();
    }, []);

    useEffect(() => {
        fetchCreneaux(medecinSelec);
    }, [medecinSelec]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        try {
            await api.post('/admin/creneaux/recurrent', {
                ...formData,
                medecin_id: medecinSelec,
            });
            setSuccess('Créneau récurrent créé avec succès !');
            setShowForm(false);
            setFormData({
                medecin_id:  '',
                jour:        'lundi',
                heure_debut: '08:00',
                heure_fin:   '12:00',
            });
            fetchCreneaux(medecinSelec);
        } catch (err) {
            setError(err.response?.data?.message || 'Erreur création');
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('Supprimer ce créneau ?')) return;
        try {
            await api.delete(`/admin/creneaux/${id}`);
            setSuccess('Créneau supprimé !');
            fetchCreneaux(medecinSelec);
        } catch (err) {
            setError('Erreur suppression');
        }
    };

    const activeMedecin = medecins.find(m => String(m.id) === String(medecinSelec));

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <Navbar />

            <div className="flex-grow max-w-5xl mx-auto px-4 py-8 w-full">

                {/* Header Banner */}
                <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-indigo-600 to-indigo-700 text-white rounded-3xl p-8 mb-8 shadow-lg">
                    <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:20px_20px]"></div>
                    <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white rounded-full blur-[80px] opacity-15"></div>
                    <div className="relative">
                        <h1 className="text-3xl font-extrabold mb-1 tracking-tight flex items-center gap-3">
                            <Clock className="h-8 w-8 text-blue-200" />
                            Gérer les créneaux
                        </h1>
                        <p className="text-blue-100 text-sm">
                            Configurez les créneaux horaires récurrents et les disponibilités hebdomadaires des médecins de la clinique.
                        </p>
                    </div>
                </div>

                {/* Notification Toast/Messages */}
                {success && (
                    <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3.5 rounded-2xl mb-6 flex items-center gap-3 animate-fade-in shadow-sm">
                        <CheckCircle2 className="h-5 w-5 text-emerald-600 flex-shrink-0" />
                        <span className="text-sm font-semibold">{success}</span>
                    </div>
                )}
                {error && (
                    <div className="bg-rose-50 border border-rose-200 text-rose-800 px-4 py-3.5 rounded-2xl mb-6 flex items-center gap-3 animate-fade-in shadow-sm">
                        <AlertCircle className="h-5 w-5 text-rose-600 flex-shrink-0" />
                        <span className="text-sm font-semibold">{error}</span>
                    </div>
                )}

                {/* Étape 1 : Choisir un médecin */}
                <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 mb-8">
                    <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                        <span className="h-6 w-6 rounded-full bg-blue-50 text-blue-750 flex items-center justify-center text-xs font-black">1</span>
                        Sélectionner le praticien
                    </h2>
                    <div className="relative">
                        <select
                            value={medecinSelec}
                            onChange={(e) => {
                                setMedecinSelec(e.target.value);
                                setShowForm(false);
                            }}
                            className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-12 pr-4 py-3.5 text-slate-800 font-bold focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition appearance-none">
                            <option value="">-- Sélectionner un médecin --</option>
                            {medecins.map(m => (
                                <option key={m.id} value={m.id}>
                                    Dr. {m.prenom} {m.nom} ({m.specialite?.nom || 'Généraliste'})
                                </option>
                            ))}
                        </select>
                        <Stethoscope className="absolute left-4 top-4 h-5 w-5 text-slate-450" />
                        <div className="absolute right-4 top-5 pointer-events-none border-l-4 border-r-4 border-t-4 border-t-slate-400 border-l-transparent border-r-transparent"></div>
                    </div>
                </div>

                {/* Étape 2 : Créneaux du médecin */}
                {medecinSelec && (
                    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 mb-8 animate-fade-in">
                        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6 border-b border-slate-50 pb-5">
                            <div>
                                <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                                    <span className="h-6 w-6 rounded-full bg-blue-50 text-blue-750 flex items-center justify-center text-xs font-black">2</span>
                                    Emploi du temps
                                </h2>
                                <p className="text-slate-800 text-lg font-extrabold mt-1">
                                    Dr. {activeMedecin?.prenom} {activeMedecin?.nom}
                                </p>
                            </div>
                            <button
                                onClick={() => setShowForm(!showForm)}
                                className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-5 py-2.5 rounded-2xl font-bold hover:from-blue-700 hover:to-indigo-700 transition active:scale-[0.98] shadow-md shadow-blue-500/10 flex items-center gap-2 self-start text-sm">
                                {showForm ? (
                                    <>
                                        <X className="h-4 w-4" />
                                        Fermer
                                    </>
                                ) : (
                                    <>
                                        <Plus className="h-4 w-4" />
                                        Ajouter un horaire
                                    </>
                                )}
                            </button>
                        </div>

                        {/* Formulaire ajout créneau */}
                        {showForm && (
                            <div className="bg-slate-50 border border-slate-150/60 rounded-3xl p-5 mb-6 animate-fade-in">
                                <h3 className="text-sm font-bold text-slate-800 mb-4 flex items-center gap-2">
                                    <Clock className="h-4 w-4 text-blue-600" />
                                    Nouveau créneau récurrent
                                </h3>
                                <form onSubmit={handleSubmit} className="space-y-5">
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                                        {/* Jour */}
                                        <div>
                                            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                                                Jour de la semaine
                                            </label>
                                            <select
                                                value={formData.jour}
                                                onChange={(e) => setFormData({ ...formData, jour: e.target.value })}
                                                className="w-full bg-white border border-slate-200 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-855 font-bold transition capitalize">
                                                {jours.map(j => (
                                                    <option key={j} value={j} className="capitalize">
                                                        {j}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        {/* Heure début */}
                                        <div>
                                            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                                                Heure de début
                                            </label>
                                            <input
                                                type="time"
                                                value={formData.heure_debut}
                                                onChange={(e) => setFormData({ ...formData, heure_debut: e.target.value })}
                                                required
                                                className="w-full bg-white border border-slate-200 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-855 font-semibold transition"
                                            />
                                        </div>

                                        {/* Heure fin */}
                                        <div>
                                            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                                                Heure de fin
                                            </label>
                                            <input
                                                type="time"
                                                value={formData.heure_fin}
                                                onChange={(e) => setFormData({ ...formData, heure_fin: e.target.value })}
                                                required
                                                className="w-full bg-white border border-slate-200 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-855 font-semibold transition"
                                            />
                                        </div>
                                    </div>

                                    <div className="flex gap-4">
                                        <button
                                            type="submit"
                                            className="flex-grow bg-blue-600 text-white py-3 rounded-2xl font-bold hover:bg-blue-700 transition active:scale-[0.98] text-sm">
                                            Créer le créneau récurrent
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setShowForm(false)}
                                            className="bg-white border border-slate-200 text-slate-700 px-6 py-3 rounded-2xl font-bold hover:bg-slate-50 transition active:scale-[0.98] text-sm">
                                            Annuler
                                        </button>
                                    </div>
                                </form>
                            </div>
                        )}

                        {/* Liste créneaux */}
                        {loading && (
                            <div className="text-center text-slate-400 py-12 font-medium">
                                Chargement des disponibilités...
                            </div>
                        )}

                        {!loading && creneaux.length === 0 && (
                            <div className="text-center py-12">
                                <div className="inline-flex p-4 rounded-full bg-slate-50 text-slate-455 mb-3">
                                    <Calendar className="h-8 w-8" />
                                </div>
                                <p className="text-slate-400 text-sm font-semibold">Aucun créneau configuré pour ce médecin</p>
                            </div>
                        )}

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {creneaux.map(c => (
                                <div key={c.id}
                                    className="bg-white border border-slate-100 rounded-3xl p-5 hover:shadow-md hover:border-slate-200 transition-all duration-300 flex items-center justify-between group">
                                    <div className="space-y-1.5">
                                        <div className="flex items-center gap-2">
                                            <Calendar className="h-4 w-4 text-slate-400" />
                                            <span className="font-extrabold text-slate-800 capitalize text-sm">{c.jour}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Clock className="h-4 w-4 text-blue-600" />
                                            <span className="text-blue-600 font-bold text-sm">
                                                {c.heure_debut} — {c.heure_fin}
                                            </span>
                                        </div>
                                        <div className="pt-1.5">
                                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-black border
                                                ${c.disponible 
                                                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200/50' 
                                                    : 'bg-rose-50 text-rose-700 border-rose-200/50'}`}>
                                                {c.disponible ? 'Disponible' : 'Indisponible'}
                                            </span>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => handleDelete(c.id)}
                                        className="bg-slate-50 text-slate-400 hover:bg-rose-50 hover:text-rose-600 p-3 rounded-2xl transition border border-slate-100 active:scale-[0.98]"
                                        title="Supprimer ce créneau">
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default GererCreneaux;