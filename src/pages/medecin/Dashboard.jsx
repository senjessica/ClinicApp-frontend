import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import Navbar from '../../components/layout/Navbar';
import { CalendarRange, Sunrise, CheckCircle2, Clock, User, Phone, Calendar, AlertCircle } from 'lucide-react';

const MedecinDashboard = () => {
    const { user } = useAuth();
    const [rdvs, setRdvs]       = useState([]);
    const [loading, setLoading] = useState(true);
    const [success, setSuccess] = useState('');
    const [error, setError]     = useState('');

    const fetchRdvs = async () => {
        try {
            const res = await api.get('/medecin/mes-rdv');
            setRdvs(res.data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRdvs();
    }, []);

    const handleConfirmer = async (id) => {
        try {
            await api.put(`/rendez-vous/${id}/confirmer`);
            setSuccess('RDV confirmé avec succès !');
            fetchRdvs();
        } catch (err) {
            setError(err.response?.data?.message || 'Erreur confirmation');
        }
    };

    const handleAnnuler = async (id) => {
        if (!confirm('Annuler ce rendez-vous ?')) return;
        try {
            await api.put(`/rendez-vous/${id}/annuler`);
            setSuccess('RDV annulé avec succès !');
            fetchRdvs();
        } catch (err) {
            setError(err.response?.data?.message || 'Erreur annulation');
        }
    };

    const statutColor = (statut) => {
        if (statut === 'confirme' || statut === 'confirmer') return 'bg-emerald-50 text-emerald-700 border-emerald-200/50';
        if (statut === 'annule' || statut === 'annuler')   return 'bg-rose-50 text-rose-700 border-rose-200/50';
        return 'bg-amber-50 text-amber-700 border-amber-200/50';
    };

    const statutLabel = (statut) => {
        if (statut === 'confirme' || statut === 'confirmer') return 'Confirmé';
        if (statut === 'annule' || statut === 'annuler')   return 'Annulé';
        return 'En attente';
    };

    const rdvAujourdhui = rdvs.filter(r =>
        r.appointment_date === new Date().toISOString().split('T')[0]
    );

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <Navbar />

            <div className="flex-grow max-w-5xl mx-auto px-4 py-8 w-full">

                {/* Header Banner */}
                <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-indigo-600 to-indigo-700 text-white rounded-3xl p-8 mb-8 shadow-lg shadow-indigo-500/10">
                    <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:20px_20px]"></div>
                    <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white rounded-full blur-[80px] opacity-15"></div>
                    <div className="relative">
                        <h1 className="text-3xl font-extrabold mb-1 tracking-tight">
                            Bonjour, Dr. {user?.prenom} {user?.nom} 👋
                        </h1>
                        <p className="text-blue-100 text-sm sm:text-base font-medium max-w-xl">
                            Espace médecin personnel. Consultez les rendez-vous du jour et gérez vos dossiers de consultation médicale.
                        </p>
                        <div className="inline-block mt-4 bg-white/10 backdrop-blur-sm border border-white/20 px-3.5 py-1 rounded-xl text-xs font-semibold text-blue-200">
                            Identifiant Médecin : {user?.reference_med}
                        </div>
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

                {/* Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 flex flex-col items-center text-center">
                        <div className="p-3 rounded-xl bg-blue-50 text-blue-600 mb-3">
                            <CalendarRange className="h-5 w-5" />
                        </div>
                        <div className="text-2xl font-black text-slate-800">{rdvs.length}</div>
                        <div className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mt-0.5">Total RDV</div>
                    </div>
                    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 flex flex-col items-center text-center">
                        <div className="p-3 rounded-xl bg-purple-50 text-purple-600 mb-3">
                            <Sunrise className="h-5 w-5" />
                        </div>
                        <div className="text-2xl font-black text-slate-800">{rdvAujourdhui.length}</div>
                        <div className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mt-0.5">Aujourd'hui</div>
                    </div>
                    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 flex flex-col items-center text-center">
                        <div className="p-3 rounded-xl bg-emerald-50 text-emerald-600 mb-3">
                            <CheckCircle2 className="h-5 w-5" />
                        </div>
                        <div className="text-2xl font-black text-slate-800">
                            {rdvs.filter(r => r.statut === 'confirmer' || r.statut === 'confirme').length}
                        </div>
                        <div className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mt-0.5">Confirmés</div>
                    </div>
                    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 flex flex-col items-center text-center">
                        <div className="p-3 rounded-xl bg-amber-50 text-amber-600 mb-3">
                            <Clock className="h-5 w-5" />
                        </div>
                        <div className="text-2xl font-black text-slate-800">
                            {rdvs.filter(r => r.statut === 'en_attente').length}
                        </div>
                        <div className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mt-0.5">En attente</div>
                    </div>
                </div>

                {/* RDV du jour */}
                {rdvAujourdhui.length > 0 && (
                    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 mb-8">
                        <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2 pb-2 border-b border-slate-100">
                            <Sunrise className="h-5 w-5 text-purple-600" />
                            Rendez-vous d'aujourd'hui ({rdvAujourdhui.length})
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {rdvAujourdhui.map(rdv => (
                                <div key={rdv.id}
                                    className="flex items-center gap-4 p-4 bg-gradient-to-tr from-slate-50 to-blue-50/20 border border-slate-100 rounded-2xl">
                                    <div className="h-10 w-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold uppercase shrink-0">
                                        {rdv.patient?.prenom?.[0] || ''}{rdv.patient?.nom?.[0] || ''}
                                    </div>
                                    <div className="flex-grow">
                                        <p className="font-bold text-slate-800 text-sm">
                                            {rdv.patient?.prenom} {rdv.patient?.nom}
                                        </p>
                                        <p className="text-xs text-blue-600 font-semibold flex items-center gap-1 mt-0.5">
                                            <Clock className="h-3 w-3" />
                                            {rdv.appointment_heure}
                                        </p>
                                    </div>
                                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${statutColor(rdv.statut)}`}>
                                        {statutLabel(rdv.statut)}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Tous les RDV */}
                <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
                    <h2 className="text-lg font-bold text-slate-900 mb-4">
                        Liste de tous les rendez-vous
                    </h2>

                    {loading && (
                        <div className="text-center py-8 text-slate-400 font-medium">
                            Chargement des données...
                        </div>
                    )}

                    {!loading && rdvs.length === 0 && (
                        <div className="text-center py-12 border border-dashed border-slate-200 rounded-3xl">
                            <div className="h-14 w-14 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center text-2xl mx-auto mb-3">
                                📭
                            </div>
                            <p className="text-slate-400 text-sm font-semibold">Aucun rendez-vous enregistré pour le moment</p>
                        </div>
                    )}

                    <div className="space-y-3">
                        {rdvs.map(rdv => (
                            <div key={rdv.id}
                                className="border border-slate-100 rounded-2xl p-4 flex flex-col md:flex-row md:items-center gap-4 hover:bg-slate-50/50 transition-colors duration-200">

                                <div className="h-10 w-10 rounded-xl bg-slate-100 text-slate-500 flex items-center justify-center text-xs font-bold uppercase shrink-0">
                                    {rdv.patient?.prenom?.[0] || ''}{rdv.patient?.nom?.[0] || ''}
                                </div>

                                <div className="flex-grow space-y-0.5">
                                    <p className="font-bold text-slate-800 text-sm">
                                        {rdv.patient?.prenom} {rdv.patient?.nom}
                                    </p>
                                    <p className="text-xs text-slate-400 font-semibold flex items-center gap-1">
                                        <Phone className="h-3.5 w-3.5 text-slate-350" />
                                        {rdv.patient?.telephone || 'Non renseigné'}
                                    </p>
                                    <div className="flex gap-4 text-xs font-bold text-blue-600">
                                        <span className="flex items-center gap-1">
                                            <Calendar className="h-3.5 w-3.5 text-slate-450" />
                                            {rdv.appointment_date}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <Clock className="h-3.5 w-3.5 text-slate-450" />
                                            {rdv.appointment_heure}
                                        </span>
                                    </div>
                                    {rdv.motif && (
                                        <p className="text-slate-500 text-xs italic bg-slate-50 rounded-lg px-2 py-1 inline-block mt-1">
                                            Motif : {rdv.motif}
                                        </p>
                                    )}
                                </div>

                                <div className="flex flex-col items-start md:items-end justify-center shrink-0">
                                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${statutColor(rdv.statut)}`}>
                                        {statutLabel(rdv.statut)}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MedecinDashboard;