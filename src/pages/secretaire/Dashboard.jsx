import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import Navbar from '../../components/layout/Navbar';
import { CalendarRange, Sunrise, Clock, Users, Search, Check, X, CheckCircle2, AlertCircle } from 'lucide-react';

const SecretaireDashboard = () => {
    const { user } = useAuth();
    const [rdvs, setRdvs]           = useState([]);
    const [patients, setPatients]   = useState([]);
    const [loading, setLoading]     = useState(true);
    const [success, setSuccess]     = useState('');
    const [error, setError]         = useState('');
    const [recherche, setRecherche] = useState('');
    const [filtre, setFiltre]       = useState('tous');

    const fetchData = async () => {
        try {
            const [rdvsRes, patientsRes] = await Promise.all([
                api.get('/admin/rendez-vous'),
                api.get('/admin/patients'),
            ]);
            setRdvs(rdvsRes.data);
            setPatients(patientsRes.data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleConfirmer = async (id) => {
        try {
            await api.put(`/rendez-vous/${id}/confirmer`);
            setSuccess('RDV confirmé avec succès !');
            fetchData();
        } catch (err) {
            setError('Erreur lors de la confirmation');
        }
    };

    const handleAnnuler = async (id) => {
        if (!confirm('Annuler ce rendez-vous ?')) return;
        try {
            await api.put(`/rendez-vous/${id}/annuler`);
            setSuccess('RDV annulé avec succès !');
            fetchData();
        } catch (err) {
            setError('Erreur lors de l\'annulation');
        }
    };

    const statutColor = (statut) => {
        if (statut === 'confirmer' || statut === 'confirme') return 'bg-emerald-50 text-emerald-700 border-emerald-200/50';
        if (statut === 'annuler' || statut === 'annule')   return 'bg-rose-50 text-rose-700 border-rose-200/50';
        return 'bg-amber-50 text-amber-700 border-amber-200/50';
    };

    const statutLabel = (statut) => {
        if (statut === 'confirmer' || statut === 'confirme') return 'Confirmé';
        if (statut === 'annuler' || statut === 'annule')   return 'Annulé';
        return 'En attente';
    };

    // Filtrer les RDV
    const rdvsFiltres = rdvs.filter(r => {
        const matchStatut = filtre === 'tous' || r.statut === filtre;
        const matchRecherche = recherche === '' ||
            `${r.patient?.nom} ${r.patient?.prenom} ${r.medecin?.nom}`
                .toLowerCase()
                .includes(recherche.toLowerCase());
        return matchStatut && matchRecherche;
    });

    const rdvAujourdhui = rdvs.filter(r =>
        r.appointment_date === new Date().toISOString().split('T')[0]
    );

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <Navbar />

            <div className="flex-grow max-w-6xl mx-auto px-4 py-8 w-full">

                {/* Header Banner */}
                <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-indigo-600 to-indigo-700 text-white rounded-3xl p-8 mb-8 shadow-lg">
                    <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:20px_20px]"></div>
                    <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white rounded-full blur-[80px] opacity-15"></div>
                    <div className="relative">
                        <h1 className="text-3xl font-extrabold mb-1 tracking-tight">
                            Bonjour, {user?.prenom} 👋
                        </h1>
                        <p className="text-blue-100 text-sm">
                            Secrétariat médical — Gérez et validez les rendez-vous des patients de la clinique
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

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 flex items-center gap-4">
                        <div className="p-3.5 rounded-xl bg-blue-50 text-blue-600">
                            <CalendarRange className="h-5 w-5" />
                        </div>
                        <div>
                            <div className="text-xl font-bold text-slate-800">{rdvs.length}</div>
                            <div className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">Total RDV</div>
                        </div>
                    </div>
                    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 flex items-center gap-4">
                        <div className="p-3.5 rounded-xl bg-purple-50 text-purple-600">
                            <Sunrise className="h-5 w-5" />
                        </div>
                        <div>
                            <div className="text-xl font-bold text-slate-800">{rdvAujourdhui.length}</div>
                            <div className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">Aujourd'hui</div>
                        </div>
                    </div>
                    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 flex items-center gap-4">
                        <div className="p-3.5 rounded-xl bg-amber-50 text-amber-600">
                            <Clock className="h-5 w-5" />
                        </div>
                        <div>
                            <div className="text-xl font-bold text-slate-800">
                                {rdvs.filter(r => r.statut === 'en_attente').length}
                            </div>
                            <div className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">En attente</div>
                        </div>
                    </div>
                    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 flex items-center gap-4">
                        <div className="p-3.5 rounded-xl bg-emerald-50 text-emerald-600">
                            <Users className="h-5 w-5" />
                        </div>
                        <div>
                            <div className="text-xl font-bold text-slate-800">{patients.length}</div>
                            <div className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">Patients</div>
                        </div>
                    </div>
                </div>

                {/* RDV du jour */}
                {rdvAujourdhui.length > 0 && (
                    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 mb-8">
                        <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2 pb-2 border-b border-slate-100">
                            <Sunrise className="h-5 w-5 text-purple-600" />
                            Rendez-vous de la journée ({rdvAujourdhui.length})
                        </h2>
                        <div className="space-y-3">
                            {rdvAujourdhui.map(rdv => (
                                <div key={rdv.id}
                                    className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 bg-slate-50/50 border border-slate-100/50 rounded-2xl">
                                    <div className="h-10 w-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold uppercase shrink-0">
                                        {rdv.patient?.prenom?.[0] || ''}{rdv.patient?.nom?.[0] || ''}
                                    </div>
                                    <div className="flex-grow">
                                        <p className="font-bold text-slate-800 text-sm">
                                            {rdv.patient?.prenom} {rdv.patient?.nom}
                                        </p>
                                        <p className="text-xs text-slate-500">
                                            Médecin : Dr. {rdv.medecin?.prenom} {rdv.medecin?.nom}
                                        </p>
                                        <p className="text-xs text-blue-600 font-bold flex items-center gap-1 mt-0.5">
                                            <Clock className="h-3 w-3" />
                                            {rdv.appointment_heure}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-3 self-start sm:self-center shrink-0">
                                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${statutColor(rdv.statut)}`}>
                                            {statutLabel(rdv.statut)}
                                        </span>
                                        {rdv.statut === 'en_attente' && (
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => handleConfirmer(rdv.id)}
                                                    className="bg-emerald-500 hover:bg-emerald-600 text-white p-1.5 rounded-xl shadow-sm shadow-emerald-500/10 active:scale-95 transition-all"
                                                    title="Confirmer">
                                                    <Check className="h-3.5 w-3.5" />
                                                </button>
                                                <button
                                                    onClick={() => handleAnnuler(rdv.id)}
                                                    className="bg-rose-550 hover:bg-rose-600 text-white p-1.5 rounded-xl shadow-sm shadow-rose-500/10 active:scale-95 transition-all"
                                                    title="Annuler">
                                                    <X className="h-3.5 w-3.5" />
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Tous les RDV */}
                <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
                    <h2 className="text-lg font-bold text-slate-900 mb-5">
                        Tous les rendez-vous
                    </h2>

                    {/* Filtres & Recherche */}
                    <div className="flex flex-col lg:flex-row gap-4 mb-6">
                        <div className="relative flex-grow">
                            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                                <Search className="h-4.5 w-4.5" />
                            </span>
                            <input
                                type="text"
                                value={recherche}
                                onChange={(e) => setRecherche(e.target.value)}
                                placeholder="Rechercher par patient ou médecin..."
                                className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50/20"
                            />
                        </div>
                        <div className="flex gap-1.5 overflow-x-auto pb-1 lg:pb-0">
                            {['tous', 'en_attente', 'confirmer', 'annuler'].map(f => (
                                <button
                                    key={f}
                                    onClick={() => setFiltre(f)}
                                    className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all shrink-0 border
                                        ${filtre === f
                                            ? 'bg-blue-600 text-white border-blue-600 shadow-sm shadow-blue-500/10'
                                            : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'
                                        }`}>
                                    {f === 'tous' ? 'Tous' :
                                     f === 'en_attente' ? 'Attente' :
                                     f === 'confirmer' ? 'Confirmés' : 'Annulés'}
                                </button>
                            ))}
                        </div>
                    </div>

                    {loading && (
                        <p className="text-center text-slate-400 py-10 font-medium">Chargement des dossiers...</p>
                    )}

                    {!loading && rdvsFiltres.length === 0 && (
                        <div className="text-center py-12 border border-dashed border-slate-200 rounded-3xl">
                            <div className="h-14 w-14 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center text-2xl mx-auto mb-3">
                                📭
                            </div>
                            <p className="text-slate-400 text-sm font-semibold">Aucun rendez-vous trouvé</p>
                        </div>
                    )}

                    <div className="space-y-3">
                        {rdvsFiltres.map(rdv => (
                            <div key={rdv.id}
                                className="border border-slate-100 rounded-2xl p-4 flex flex-col md:flex-row md:items-center gap-4 hover:bg-slate-50/50 transition-colors duration-200">

                                <div className="h-10 w-10 rounded-xl bg-slate-100 text-slate-500 flex items-center justify-center text-xs font-bold uppercase shrink-0">
                                    {rdv.patient?.prenom?.[0] || ''}{rdv.patient?.nom?.[0] || ''}
                                </div>

                                <div className="flex-grow space-y-0.5">
                                    <p className="font-bold text-slate-800 text-sm">
                                        {rdv.patient?.prenom} {rdv.patient?.nom}
                                    </p>
                                    <p className="text-xs text-slate-500">
                                        Dr. {rdv.medecin?.prenom} {rdv.medecin?.nom}
                                        {rdv.medecin?.specialite && ` — ${rdv.medecin.specialite.nom}`}
                                    </p>
                                    <div className="flex gap-4 text-xs font-bold text-blue-600">
                                        <span>📅 {rdv.appointment_date}</span>
                                        <span>🕐 {rdv.appointment_heure}</span>
                                    </div>
                                    {rdv.motif && (
                                        <p className="text-slate-400 text-[10px] bg-slate-50 border border-slate-100 rounded px-1.5 py-0.5 inline-block">
                                            Motif : {rdv.motif}
                                        </p>
                                    )}
                                </div>

                                <div className="flex items-center gap-3 shrink-0 self-start md:self-center">
                                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${statutColor(rdv.statut)}`}>
                                        {statutLabel(rdv.statut)}
                                    </span>
                                    {rdv.statut === 'en_attente' && (
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => handleConfirmer(rdv.id)}
                                                className="bg-emerald-500 hover:bg-emerald-600 text-white p-1.5 rounded-xl shadow-sm active:scale-95 transition-all"
                                                title="Confirmer">
                                                <Check className="h-3.5 w-3.5" />
                                            </button>
                                            <button
                                                onClick={() => handleAnnuler(rdv.id)}
                                                className="bg-rose-550 hover:bg-rose-600 text-white p-1.5 rounded-xl shadow-sm active:scale-95 transition-all"
                                                title="Annuler">
                                                <X className="h-3.5 w-3.5" />
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SecretaireDashboard;