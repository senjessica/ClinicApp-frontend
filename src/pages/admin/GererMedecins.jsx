import { useState, useEffect } from 'react';
import api from '../../services/api';
import Navbar from '../../components/layout/Navbar';
import { 
    Plus, 
    X, 
    Search, 
    Stethoscope, 
    Mail, 
    Phone, 
    Pencil, 
    Trash2, 
    UserPlus,
    AlertCircle, 
    CheckCircle2,
    Lock,
    User
} from 'lucide-react';

const GererMedecins = () => {
    const [medecins, setMedecins]       = useState([]);
    const [specialites, setSpecialites] = useState([]);
    const [loading, setLoading]         = useState(true);
    const [success, setSuccess]         = useState('');
    const [error, setError]             = useState('');
    const [showForm, setShowForm]       = useState(false);
    const [editing, setEditing]         = useState(null);
    const [searchQuery, setSearchQuery] = useState('');

    const [formData, setFormData] = useState({
        nom:           '',
        prenom:        '',
        email:         '',
        password:      '',
        telephone:     '',
        specialite_id: '',
    });

    const fetchData = async () => {
        try {
            const [medecinRes, specialiteRes] = await Promise.all([
                api.get('/medecins'),
                api.get('/specialites'),
            ]);
            setMedecins(medecinRes.data);
            setSpecialites(specialiteRes.data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        try {
            if (editing) {
                await api.put(`/admin/medecins/${editing.id}`, formData);
                setSuccess('Médecin modifié avec succès !');
            } else {
                await api.post('/admin/medecins', formData);
                setSuccess('Médecin créé avec succès !');
            }
            setFormData({
                nom: '', prenom: '', email: '',
                password: '', telephone: '', specialite_id: '',
            });
            setShowForm(false);
            setEditing(null);
            fetchData();
        } catch (err) {
            const errors = err.response?.data?.errors;
            if (errors) {
                setError(Object.values(errors)[0][0]);
            } else {
                setError(err.response?.data?.message || 'Erreur');
            }
        }
    };

    const handleEdit = (medecin) => {
        setEditing(medecin);
        setFormData({
            nom:           medecin.nom,
            prenom:        medecin.prenom,
            email:         medecin.email,
            password:      '',
            telephone:     medecin.telephone || '',
            specialite_id: medecin.specialite_id,
        });
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (!confirm('Supprimer ce médecin ?')) return;
        try {
            await api.delete(`/admin/medecins/${id}`);
            setSuccess('Médecin supprimé !');
            fetchData();
        } catch (err) {
            setError('Erreur suppression');
        }
    };

    const filteredMedecins = medecins.filter(m => {
        const fullName = `${m.prenom} ${m.nom}`.toLowerCase();
        const specName = (m.specialite?.nom || '').toLowerCase();
        const email = (m.email || '').toLowerCase();
        const query = searchQuery.toLowerCase();
        return fullName.includes(query) || specName.includes(query) || email.includes(query);
    });

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <Navbar />

            <div className="flex-grow max-w-7xl mx-auto px-4 py-8 w-full">

                {/* Header Banner */}
                <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-indigo-600 to-indigo-700 text-white rounded-3xl p-8 mb-8 shadow-lg">
                    <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:20px_20px]"></div>
                    <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white rounded-full blur-[80px] opacity-15"></div>
                    <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <h1 className="text-3xl font-extrabold mb-1 tracking-tight flex items-center gap-3">
                                <Stethoscope className="h-8 w-8 text-blue-200" />
                                Gérer les médecins
                            </h1>
                            <p className="text-blue-100 text-sm">
                                Créez les comptes des praticiens et associez-les à leurs spécialités respectives.
                            </p>
                        </div>
                        <button
                            onClick={() => {
                                setShowForm(!showForm);
                                setEditing(null);
                                setFormData({
                                    nom: '', prenom: '', email: '',
                                    password: '', telephone: '', specialite_id: '',
                                });
                            }}
                            className="bg-white text-indigo-700 px-5 py-2.5 rounded-2xl font-bold hover:bg-blue-50 transition active:scale-[0.98] shadow-md flex items-center gap-2 self-start md:self-auto text-sm">
                            {showForm ? (
                                <>
                                    <X className="h-4 w-4" />
                                    Fermer le formulaire
                                </>
                            ) : (
                                <>
                                    <Plus className="h-4 w-4" />
                                    Ajouter un médecin
                                </>
                            )}
                        </button>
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

                {/* Formulaire de création / modification */}
                {showForm && (
                    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 mb-8 max-w-3xl mx-auto animate-fade-in">
                        <h2 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2.5 border-b border-slate-100 pb-3">
                            {editing ? (
                                <>
                                    <Pencil className="h-5 w-5 text-blue-600" />
                                    Modifier le profil du médecin
                                </>
                            ) : (
                                <>
                                    <UserPlus className="h-5 w-5 text-blue-600" />
                                    Enregistrer un nouveau médecin
                                </>
                            )}
                        </h2>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                                        Nom
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.nom}
                                        onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                                        required
                                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-850 font-medium transition"
                                        placeholder="Ex. Dupont"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                                        Prénom
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.prenom}
                                        onChange={(e) => setFormData({ ...formData, prenom: e.target.value })}
                                        required
                                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-850 font-medium transition"
                                        placeholder="Ex. Jean"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        required
                                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-850 font-medium transition"
                                        placeholder="jean.dupont@clinique.com"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                                        Téléphone
                                    </label>
                                    <input
                                        type="tel"
                                        value={formData.telephone}
                                        onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
                                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-850 font-medium transition"
                                        placeholder="+225 0102030405"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                                        Mot de passe {editing && <span className="lowercase text-slate-400 font-normal">(laisser vide pour ne pas modifier)</span>}
                                    </label>
                                    <div className="relative">
                                        <input
                                            type="password"
                                            value={formData.password}
                                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                            required={!editing}
                                            placeholder="••••••••"
                                            className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-850 font-medium transition"
                                        />
                                        <Lock className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                                        Spécialité
                                    </label>
                                    <select
                                        value={formData.specialite_id}
                                        onChange={(e) => setFormData({ ...formData, specialite_id: e.target.value })}
                                        required
                                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-850 font-medium transition">
                                        <option value="">-- Sélectionner --</option>
                                        {specialites.map(s => (
                                            <option key={s.id} value={s.id}>{s.nom}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="flex gap-4 border-t border-slate-100 pt-5">
                                <button
                                    type="submit"
                                    className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-2xl font-bold hover:from-blue-700 hover:to-indigo-700 transition active:scale-[0.98] shadow-md shadow-blue-500/10 text-sm">
                                    {editing ? 'Sauvegarder les modifications' : 'Enregistrer le médecin'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowForm(false);
                                        setEditing(null);
                                    }}
                                    className="bg-slate-100 text-slate-700 px-6 py-3 rounded-2xl font-bold hover:bg-slate-200 transition active:scale-[0.98] text-sm">
                                    Annuler
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                {/* Recherche & Liste */}
                <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                        <div>
                            <h2 className="text-xl font-bold text-slate-800">
                                Liste des médecins ({filteredMedecins.length})
                            </h2>
                            <p className="text-slate-400 text-xs">Rechercher par nom, prénom ou discipline</p>
                        </div>
                        <div className="relative max-w-sm w-full">
                            <input
                                type="text"
                                placeholder="Rechercher..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-850 font-medium transition"
                            />
                            <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                            {searchQuery && (
                                <button 
                                    onClick={() => setSearchQuery('')}
                                    className="absolute right-3 top-3 text-slate-400 hover:text-slate-600">
                                    <X className="h-4 w-4" />
                                </button>
                            )}
                        </div>
                    </div>

                    {loading && (
                        <div className="text-center text-slate-400 py-12 font-medium">
                            Chargement de la liste des praticiens...
                        </div>
                    )}

                    {!loading && filteredMedecins.length === 0 && (
                        <div className="text-center py-12">
                            <div className="inline-flex p-4 rounded-full bg-slate-50 text-slate-400 mb-3">
                                <User className="h-8 w-8" />
                            </div>
                            <p className="text-slate-400 text-sm font-semibold">Aucun médecin trouvé</p>
                        </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {filteredMedecins.map(m => {
                            const initiaux = `${m.prenom?.[0] || ''}${m.nom?.[0] || ''}`.toUpperCase();
                            return (
                                <div key={m.id}
                                    className="bg-white border border-slate-100 rounded-3xl p-5 hover:shadow-md hover:border-slate-200/80 transition-all duration-300 flex flex-col justify-between group">
                                    <div>
                                        <div className="flex items-center gap-4 mb-4">
                                            <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 text-blue-600 flex items-center justify-center font-bold text-sm border border-blue-100/50">
                                                {initiaux || <User className="h-5 w-5" />}
                                            </div>
                                            <div>
                                                <h3 className="font-extrabold text-slate-850 group-hover:text-blue-600 transition-colors">
                                                    Dr. {m.prenom} {m.nom}
                                                </h3>
                                                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-50 text-blue-750 mt-1">
                                                    <Stethoscope className="h-3 w-3" />
                                                    {m.specialite?.nom || 'Généraliste'}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="space-y-2.5 border-t border-slate-50 pt-4 text-slate-500 text-xs">
                                            <div className="flex items-center gap-2">
                                                <Mail className="h-3.5 w-3.5 text-slate-400 flex-shrink-0" />
                                                <span className="truncate">{m.email}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Phone className="h-3.5 w-3.5 text-slate-400 flex-shrink-0" />
                                                <span>{m.telephone || 'Non renseigné'}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex gap-2.5 mt-5 border-t border-slate-50 pt-4">
                                        <button
                                            onClick={() => handleEdit(m)}
                                            className="flex-1 inline-flex items-center justify-center gap-1.5 bg-slate-50 text-slate-700 hover:bg-blue-50 hover:text-blue-700 py-2.5 rounded-2xl text-xs font-bold transition active:scale-[0.98] border border-slate-100">
                                            <Pencil className="h-3.5 w-3.5" />
                                            Modifier
                                        </button>
                                        <button
                                            onClick={() => handleDelete(m.id)}
                                            className="inline-flex items-center justify-center bg-slate-50 text-rose-600 hover:bg-rose-50 hover:text-rose-700 p-2.5 rounded-2xl text-xs font-bold transition active:scale-[0.98] border border-slate-100"
                                            title="Supprimer le médecin">
                                            <Trash2 className="h-3.5 w-3.5" />
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GererMedecins;