import { useState, useEffect } from 'react';
import api from '../../services/api';
import Navbar from '../../components/layout/Navbar';
import { 
    Users, 
    Search, 
    User, 
    Mail, 
    Phone, 
    Calendar, 
    HeartPulse, 
    Trash2, 
    AlertCircle, 
    CheckCircle2, 
    FileText, 
    Heart,
    MapPin,
    Briefcase,
    Activity,
    ShieldAlert
} from 'lucide-react';

const GererPatients = () => {
    const [patients, setPatients]   = useState([]);
    const [loading, setLoading]     = useState(true);
    const [success, setSuccess]     = useState('');
    const [error, setError]         = useState('');
    const [selected, setSelected]   = useState(null);
    const [recherche, setRecherche] = useState('');

    const fetchPatients = async () => {
        try {
            const res = await api.get('/admin/patients');
            setPatients(res.data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPatients();
    }, []);

    const handleDelete = async (id) => {
        if (!confirm('Supprimer ce patient ?')) return;
        try {
            await api.delete(`/admin/patients/${id}`);
            setSuccess('Patient supprimé !');
            setSelected(null);
            fetchPatients();
        } catch (err) {
            setError('Erreur suppression');
        }
    };

    const getSexeBadge = (sexe) => {
        return sexe?.toLowerCase() === 'masculin'
            ? 'bg-blue-50 text-blue-750 border-blue-200/50'
            : 'bg-pink-50 text-pink-750 border-pink-200/50';
    };

    // Filtrer par recherche
    const patientsFiltres = patients.filter(p =>
        `${p.nom} ${p.prenom} ${p.email} ${p.telephone}`
            .toLowerCase()
            .includes(recherche.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <Navbar />

            <div className="flex-grow max-w-7xl mx-auto px-4 py-8 w-full">

                {/* Header Banner */}
                <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-indigo-600 to-indigo-700 text-white rounded-3xl p-8 mb-8 shadow-lg">
                    <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:20px_20px]"></div>
                    <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white rounded-full blur-[80px] opacity-15"></div>
                    <div className="relative">
                        <h1 className="text-3xl font-extrabold mb-1 tracking-tight flex items-center gap-3">
                            <Users className="h-8 w-8 text-blue-200" />
                            Gérer les patients
                        </h1>
                        <p className="text-blue-100 text-sm">
                            Consultez les fiches détaillées, dossiers médicaux et coordonnées des patients enregistrés.
                        </p>
                    </div>
                </div>

                {/* Messages */}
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

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                    {/* Liste patients (1/3) */}
                    <div className="md:col-span-1 bg-white rounded-3xl border border-slate-100 shadow-sm p-5 flex flex-col h-[calc(100vh-280px)] min-h-[500px]">
                        <div className="mb-4">
                            <h2 className="text-lg font-bold text-slate-800 mb-1">
                                Dossiers Patients
                            </h2>
                            <p className="text-slate-400 text-xs mb-3">Total : {patientsFiltres.length} patient(s)</p>

                            {/* Recherche */}
                            <div className="relative">
                                <input
                                    type="text"
                                    value={recherche}
                                    onChange={(e) => setRecherche(e.target.value)}
                                    placeholder="Nom, email, tel..."
                                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-850 font-medium transition"
                                />
                                <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                            </div>
                        </div>

                        {/* Contenu défilant */}
                        <div className="flex-grow overflow-y-auto pr-1 space-y-2.5">
                            {loading && (
                                <div className="text-center text-slate-400 py-12 text-sm font-medium">
                                    Chargement de la liste...
                                </div>
                            )}

                            {!loading && patientsFiltres.length === 0 && (
                                <div className="text-center py-12 text-slate-400 text-sm font-medium">
                                    Aucun patient trouvé
                                </div>
                            )}

                            {patientsFiltres.map(p => {
                                const initiaux = `${p.prenom?.[0] || ''}${p.nom?.[0] || ''}`.toUpperCase();
                                const isSelected = selected?.id === p.id;
                                return (
                                    <div
                                        key={p.id}
                                        onClick={() => setSelected(p)}
                                        className={`p-4 rounded-2xl cursor-pointer border transition-all duration-200 flex items-center gap-3.5
                                            ${isSelected
                                                ? 'bg-blue-50/50 border-blue-300 shadow-sm'
                                                : 'bg-white border-slate-100 hover:bg-slate-50 hover:border-slate-200'
                                            }`}>
                                        <div className={`h-11 w-11 rounded-xl flex items-center justify-center font-bold text-xs flex-shrink-0 border
                                            ${isSelected 
                                                ? 'bg-blue-600 text-white border-blue-600' 
                                                : 'bg-slate-50 text-slate-600 border-slate-100'}`}>
                                            {initiaux || <User className="h-4 w-4" />}
                                        </div>
                                        <div className="min-w-0 flex-grow">
                                            <p className="font-extrabold text-slate-800 text-sm truncate">
                                                {p.prenom} {p.nom}
                                            </p>
                                            <p className="text-xs text-slate-450 truncate mt-0.5">
                                                {p.email}
                                            </p>
                                            <div className="flex items-center gap-2 mt-2">
                                                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold border capitalize ${getSexeBadge(p.sexe)}`}>
                                                    {p.sexe || 'non précisé'}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Détail patient (2/3) */}
                    <div className="md:col-span-2">
                        {!selected ? (
                            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-12 text-center h-full flex flex-col items-center justify-center min-h-[500px]">
                                <div className="p-5 rounded-full bg-slate-50 text-slate-400 mb-4">
                                    <FileText className="h-10 w-10" />
                                </div>
                                <h3 className="font-bold text-slate-700 text-lg mb-1">Dossier médical</h3>
                                <p className="text-slate-400 text-sm max-w-sm">
                                    Sélectionnez un patient dans la colonne de gauche pour afficher son dossier et ses antécédents médicaux.
                                </p>
                            </div>
                        ) : (
                            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 space-y-8 animate-fade-in">

                                {/* En-tête patient */}
                                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-100 pb-6">
                                    <div className="flex items-center gap-4">
                                        <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white flex items-center justify-center font-extrabold text-lg border border-blue-600/10 shadow-md">
                                            {`${selected.prenom?.[0] || ''}${selected.nom?.[0] || ''}`.toUpperCase()}
                                        </div>
                                        <div>
                                            <h2 className="text-2xl font-black text-slate-850">
                                                {selected.prenom} {selected.nom}
                                            </h2>
                                            <p className="text-slate-500 text-sm font-medium mt-0.5">
                                                {selected.email}
                                            </p>
                                            <div className="flex items-center gap-2.5 mt-2">
                                                <span className="bg-blue-50 text-blue-750 border border-blue-100 text-[10px] px-2.5 py-0.5 rounded-full font-bold">
                                                    Réf : {selected.reference_pat}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => handleDelete(selected.id)}
                                        className="bg-rose-50 text-rose-600 border border-rose-100 hover:bg-rose-100 hover:text-rose-700 px-4 py-2.5 rounded-2xl text-xs font-bold transition flex items-center gap-1.5 active:scale-[0.98]">
                                        <Trash2 className="h-4 w-4" />
                                        Supprimer le patient
                                    </button>
                                </div>

                                {/* Infos personnelles */}
                                <div>
                                    <h3 className="text-sm font-bold text-slate-800 mb-4 flex items-center gap-2 border-b border-slate-50 pb-2">
                                        <User className="h-4 w-4 text-blue-600" />
                                        Informations personnelles
                                    </h3>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                                        {[
                                            { label: 'Téléphone', value: selected.telephone, icon: Phone },
                                            { label: 'Date de naissance', value: selected.date_naissance, icon: Calendar },
                                            { label: 'Sexe', value: selected.sexe, icon: User, className: 'capitalize font-bold' },
                                            { label: 'Adresse', value: selected.adresse, icon: MapPin },
                                            { label: 'Profession', value: selected.profession, icon: Briefcase },
                                        ].map((item) => {
                                            const IconComp = item.icon || User;
                                            return (
                                                <div key={item.label} className="bg-slate-50/50 p-4 rounded-2xl border border-slate-100">
                                                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                                                        {item.label}
                                                    </p>
                                                    <p className={`text-slate-800 text-sm font-semibold flex items-center gap-1.5 ${item.className || ''}`}>
                                                        <IconComp className="h-3.5 w-3.5 text-slate-400" />
                                                        {item.value || '—'}
                                                    </p>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Infos médicales */}
                                <div>
                                    <h3 className="text-sm font-bold text-slate-800 mb-4 flex items-center gap-2 border-b border-slate-50 pb-2">
                                        <HeartPulse className="h-4 w-4 text-blue-600" />
                                        Dossier de Santé
                                    </h3>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                                        <div className="bg-slate-50/50 p-4 rounded-2xl border border-slate-100 flex items-center justify-between">
                                            <div>
                                                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                                                    Groupe Sanguin
                                                </p>
                                                <p className="text-2xl font-black text-rose-600">
                                                    {selected.groupe_sanguin || '—'}
                                                </p>
                                            </div>
                                            <Heart className="h-8 w-8 text-rose-200" />
                                        </div>
                                        <div className="bg-slate-50/50 p-4 rounded-2xl border border-slate-100 flex items-center justify-between">
                                            <div>
                                                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                                                    Électrophorèse
                                                </p>
                                                <p className="text-2xl font-black text-blue-600">
                                                    {selected.electrophorese || '—'}
                                                </p>
                                            </div>
                                            <Activity className="h-8 w-8 text-blue-200" />
                                        </div>
                                    </div>

                                    {/* Antécédents */}
                                    <div className="bg-slate-50/50 p-5 rounded-3xl border border-slate-100">
                                        <p className="text-xs font-bold text-slate-500 mb-2">
                                            Antécédents médicaux / Allergies / Notes
                                        </p>
                                        <p className="text-sm text-slate-700 leading-relaxed">
                                            {selected.antecedents_medicaux || 'Aucun antécédent médical mentionné dans le dossier.'}
                                        </p>
                                    </div>
                                </div>

                                {/* Contact d'urgence */}
                                <div>
                                    <h3 className="text-sm font-bold text-slate-800 mb-4 flex items-center gap-2 border-b border-slate-50 pb-2">
                                        <ShieldAlert className="h-4 w-4 text-rose-500" />
                                        Contact d'urgence
                                    </h3>
                                    {selected.contact_urgence_nom ? (
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 bg-rose-50/20 border border-rose-100/50 p-5 rounded-3xl">
                                            <div>
                                                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-450 mb-1">Nom du contact</p>
                                                <p className="font-extrabold text-slate-800 text-sm">
                                                    {selected.contact_urgence_nom}
                                                </p>
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-455 mb-1">Téléphone d'urgence</p>
                                                <p className="font-extrabold text-rose-700 text-sm flex items-center gap-1.5">
                                                    <Phone className="h-3.5 w-3.5" />
                                                    {selected.contact_urgence_tel}
                                                </p>
                                            </div>
                                        </div>
                                    ) : (
                                        <p className="text-xs text-slate-400 italic">Aucun contact d'urgence défini.</p>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GererPatients;