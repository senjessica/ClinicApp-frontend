import { useState, useEffect } from 'react';
import api from '../../services/api';
import Navbar from '../../components/layout/Navbar';
import { 
    Plus, 
    X, 
    Search, 
    Pencil, 
    Trash2, 
    Award, 
    Activity,
    AlertCircle, 
    CheckCircle2,
    DollarSign,
    FileText
} from 'lucide-react';

const GererSpecialites = () => {
    const [specialites, setSpecialites] = useState([]);
    const [loading, setLoading]         = useState(true);
    const [success, setSuccess]         = useState('');
    const [error, setError]             = useState('');
    const [showForm, setShowForm]       = useState(false);
    const [editing, setEditing]         = useState(null);
    const [searchQuery, setSearchQuery] = useState('');

    const [formData, setFormData] = useState({
        nom: '',
        description: '',
        prix: 5000,
    });

    const fetchSpecialites = async () => {
        try {
            const res = await api.get('/specialites');
            setSpecialites(res.data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSpecialites();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        try {
            if (editing) {
                await api.put(`/admin/specialites/${editing.id}`, formData);
                setSuccess('Spécialité modifiée avec succès !');
            } else {
                await api.post('/admin/specialites', formData);
                setSuccess('Spécialité créée avec succès !');
            }
            setFormData({ nom: '', description: '', prix: 5000 });
            setShowForm(false);
            setEditing(null);
            fetchSpecialites();
        } catch (err) {
            setError(err.response?.data?.message || 'Erreur');
        }
    };

    const handleEdit = (specialite) => {
        setEditing(specialite);
        setFormData({
            nom:         specialite.nom,
            description: specialite.description || '',
            prix:        specialite.prix || 5000,
        });
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (!confirm('Supprimer cette spécialité ?')) return;
        try {
            await api.delete(`/admin/specialites/${id}`);
            setSuccess('Spécialité supprimée !');
            fetchSpecialites();
        } catch (err) {
            setError('Erreur suppression');
        }
    };

    const filteredSpecialites = specialites.filter(s => {
        const nom = (s.nom || '').toLowerCase();
        const desc = (s.description || '').toLowerCase();
        const query = searchQuery.toLowerCase();
        return nom.includes(query) || desc.includes(query);
    });

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <Navbar />

            <div className="flex-grow max-w-5xl mx-auto px-4 py-8 w-full">

                {/* Header Banner */}
                <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-indigo-600 to-indigo-700 text-white rounded-3xl p-8 mb-8 shadow-lg">
                    <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:20px_20px]"></div>
                    <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white rounded-full blur-[80px] opacity-15"></div>
                    <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <h1 className="text-3xl font-extrabold mb-1 tracking-tight flex items-center gap-3">
                                <Award className="h-8 w-8 text-blue-200" />
                                Gérer les spécialités
                            </h1>
                            <p className="text-blue-100 text-sm">
                                Configurez les frais de consultation et les disciplines médicales disponibles au sein de la clinique.
                            </p>
                        </div>
                        <button
                            onClick={() => {
                                setShowForm(!showForm);
                                setEditing(null);
                                setFormData({ nom: '', description: '', prix: 5000 });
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
                                    Ajouter une spécialité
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

                {/* Formulaire */}
                {showForm && (
                    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 mb-8 max-w-2xl mx-auto animate-fade-in">
                        <h2 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2.5 border-b border-slate-100 pb-3">
                            {editing ? (
                                <>
                                    <Pencil className="h-5 w-5 text-blue-600" />
                                    Modifier la spécialité
                                </>
                            ) : (
                                <>
                                    <Plus className="h-5 w-5 text-blue-655" />
                                    Créer une nouvelle spécialité
                                </>
                            )}
                        </h2>
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                                    Nom de la spécialité
                                </label>
                                <input
                                    type="text"
                                    value={formData.nom}
                                    onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                                    required
                                    placeholder="Ex: Cardiologie"
                                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-855 font-semibold transition"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                                    Description / Détails
                                </label>
                                <input
                                    type="text"
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    placeholder="Ex: Consultations cardiaques, bilans, etc."
                                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-855 font-semibold transition"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                                    Frais de consultation (FCFA)
                                </label>
                                <div className="relative">
                                    <input 
                                        type="number" 
                                        value={formData.prix} 
                                        onChange={(e) => setFormData({ ...formData, prix: e.target.value })} 
                                        required 
                                        placeholder="Ex: 5000"
                                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-855 font-bold transition"
                                    />
                                    <DollarSign className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
                                </div>
                            </div>
                            <div className="flex gap-4 border-t border-slate-100 pt-5">
                                <button
                                    type="submit"
                                    className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-2xl font-bold hover:from-blue-700 hover:to-indigo-700 transition active:scale-[0.98] shadow-md shadow-blue-500/10 text-sm">
                                    {editing ? 'Sauvegarder' : 'Créer la spécialité'}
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
                                Liste des spécialités ({filteredSpecialites.length})
                            </h2>
                            <p className="text-slate-400 text-xs">Frais et libellés médicaux</p>
                        </div>
                        <div className="relative max-w-sm w-full">
                            <input
                                type="text"
                                placeholder="Rechercher une discipline..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-855 font-medium transition"
                            />
                            <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                            {searchQuery && (
                                <button 
                                    onClick={() => setSearchQuery('')}
                                    className="absolute right-3 top-3 text-slate-400 hover:text-slate-655">
                                    <X className="h-4 w-4" />
                                </button>
                            )}
                        </div>
                    </div>

                    {loading && (
                        <div className="text-center text-slate-400 py-12 font-medium">
                            Chargement des spécialités...
                        </div>
                    )}

                    {!loading && filteredSpecialites.length === 0 && (
                        <div className="text-center py-12">
                            <div className="inline-flex p-4 rounded-full bg-slate-50 text-slate-400 mb-3">
                                <Activity className="h-8 w-8" />
                            </div>
                            <p className="text-slate-400 text-sm font-semibold">Aucune spécialité trouvée</p>
                        </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {filteredSpecialites.map(s => (
                            <div key={s.id}
                                className="bg-white border border-slate-100 rounded-3xl p-5 hover:shadow-md hover:border-slate-200 transition-all duration-300 flex items-center justify-between group">
                                <div className="space-y-1">
                                    <h3 className="font-extrabold text-slate-800 text-base">{s.nom}</h3>
                                    {s.description ? (
                                        <p className="text-xs text-slate-500 font-medium">{s.description}</p>
                                    ) : (
                                        <p className="text-xs text-slate-400 italic">Aucune description</p>
                                    )}
                                    <div className="pt-2">
                                        <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-750 border border-blue-100 text-xs px-2.5 py-1 rounded-full font-extrabold">
                                            {s.prix?.toLocaleString() || '0'} FCFA / consultation
                                        </span>
                                    </div>
                                </div>
                                <div className="flex gap-2 self-start">
                                    <button
                                        onClick={() => handleEdit(s)}
                                        className="bg-slate-50 text-slate-600 hover:bg-blue-50 hover:text-blue-600 p-2.5 rounded-2xl transition border border-slate-100 active:scale-[0.98]"
                                        title="Modifier">
                                        <Pencil className="h-4 w-4" />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(s.id)}
                                        className="bg-slate-50 text-rose-600 hover:bg-rose-50 hover:text-rose-700 p-2.5 rounded-2xl transition border border-slate-100 active:scale-[0.98]"
                                        title="Supprimer">
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GererSpecialites;