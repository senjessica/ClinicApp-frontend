import { useState, useEffect } from 'react';
import api from '../../services/api';
import Navbar from '../../components/layout/Navbar';
import { Link } from 'react-router-dom';
import { Calendar, CalendarCheck2, Clock, MapPin, XCircle, CreditCard, AlertCircle, FileText, CheckCircle } from 'lucide-react';

const MesRendezVous = () => {
    const [rdvs, setRdvs]       = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError]     = useState('');
    const [success, setSuccess] = useState('');

    const fetchRdvs = async () => {
        try {
            const res = await api.get('/rendez-vous/mes-rdv');
            setRdvs(res.data);
        } catch (e) {
            setError('Erreur lors du chargement des RDV');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRdvs();
    }, []);

    const handleAnnuler = async (id) => {
        if (!confirm('Voulez-vous vraiment annuler ce rendez-vous ?')) return;
        try {
            await api.put(`/rendez-vous/${id}/annuler`);
            setSuccess('Rendez-vous annulé avec succès');
            fetchRdvs();
        } catch (err) {
            setError(err.response?.data?.message || 'Erreur annulation');
        }
    };

    const statutColor = (statut) => {
        if (statut === 'confirmer' || statut === 'confirme') return 'bg-emerald-50 text-emerald-700 border-emerald-250/40';
        if (statut === 'annuler' || statut === 'annule')   return 'bg-rose-50 text-rose-700 border-rose-250/40';
        return 'bg-amber-50 text-amber-700 border-amber-250/40';
    };

    const statutLabel = (statut) => {
        if (statut === 'confirmer' || statut === 'confirme')  return 'Confirmé';
        if (statut === 'annuler' || statut === 'annule')    return 'Annulé';
        return 'En attente de paiement';
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <Navbar />

            <div className="flex-grow max-w-4xl mx-auto px-4 py-8 w-full">

                {/* Header */}
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-3xl p-6 mb-8 shadow-md">
                    <h1 className="text-2xl font-bold mb-1 flex items-center gap-2">
                        <CalendarCheck2 className="h-6 w-6" />
                        Mes rendez-vous
                    </h1>
                    <p className="text-blue-100 text-sm">
                        Suivez l'historique et gérez vos réservations médicales
                    </p>
                </div>

                {/* Messages */}
                {success && (
                    <div className="flex items-center gap-2 bg-emerald-50 text-emerald-700 border border-emerald-100 px-4 py-3 rounded-2xl mb-6 text-sm">
                        <CheckCircle className="h-4.5 w-4.5 shrink-0" />
                        <span>{success}</span>
                    </div>
                )}
                {error && (
                    <div className="flex items-center gap-2 bg-rose-50 text-rose-700 border border-rose-100 px-4 py-3 rounded-2xl mb-6 text-sm">
                        <AlertCircle className="h-4.5 w-4.5 shrink-0" />
                        <span>{error}</span>
                    </div>
                )}

                {/* Chargement */}
                {loading && (
                    <div className="text-center py-12 text-slate-400 font-medium">
                        Chargement des rendez-vous...
                    </div>
                )}

                {/* Aucun RDV */}
                {!loading && rdvs.length === 0 && (
                    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-12 text-center max-w-md mx-auto">
                        <div className="h-16 w-16 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
                            📭
                        </div>
                        <h3 className="text-lg font-bold text-slate-800 mb-1">Aucun rendez-vous</h3>
                        <p className="text-slate-400 text-sm mb-6">
                            Vous n'avez pas encore pris de rendez-vous dans notre clinique.
                        </p>
                        <Link to="/patient/rendez-vous"
                            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl font-semibold shadow-md active:scale-[0.98] transition-all inline-block">
                            Prendre un rendez-vous
                        </Link>
                    </div>
                )}

                {/* Liste des RDV */}
                <div className="space-y-4">
                    {rdvs.map(rdv => (
                        <div key={rdv.id}
                            className="bg-white rounded-3xl border border-slate-100/60 shadow-sm p-6 flex flex-col md:flex-row md:items-center gap-5 hover:shadow-md transition-shadow duration-300">

                            {/* Médecin Avatar Badge */}
                            <div className="h-14 w-14 rounded-2xl bg-gradient-to-tr from-blue-50 to-indigo-50/50 text-blue-600 flex items-center justify-center text-lg font-bold uppercase shrink-0">
                                {rdv.medecin?.prenom?.[0] || ''}{rdv.medecin?.nom?.[0] || ''}
                            </div>

                            {/* Infos */}
                            <div className="flex-grow space-y-1">
                                <div className="flex flex-wrap items-center gap-2">
                                    <p className="font-bold text-slate-800 text-lg">
                                        Dr. {rdv.medecin?.prenom} {rdv.medecin?.nom}
                                    </p>
                                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 font-medium">
                                        {rdv.medecin?.specialite?.nom}
                                    </span>
                                </div>
                                <div className="flex flex-wrap gap-x-4 gap-y-1 text-slate-500 text-xs font-semibold">
                                    <span className="flex items-center gap-1 text-blue-600">
                                        <Calendar className="h-3.5 w-3.5" />
                                        {rdv.appointment_date}
                                    </span>
                                    <span className="flex items-center gap-1 text-blue-600">
                                        <Clock className="h-3.5 w-3.5" />
                                        {rdv.appointment_heure}
                                    </span>
                                </div>
                                {rdv.motif && (
                                    <p className="text-slate-500 text-xs mt-1.5 pt-1.5 border-t border-slate-50 flex items-start gap-1">
                                        <FileText className="h-3.5 w-3.5 text-slate-400 shrink-0 mt-0.5" />
                                        <span>Motif : {rdv.motif}</span>
                                    </p>
                                )}
                            </div>

                            {/* Statut + Actions */}
                            <div className="flex flex-col items-start md:items-end gap-3 justify-center shrink-0">
                                <span className={`px-3 py-1 rounded-full text-xs font-bold border ${statutColor(rdv.statut)}`}>
                                    {statutLabel(rdv.statut)}
                                </span>
                                {(rdv.statut === 'confirmer' || rdv.statut === 'confirme') && (
                                    <button
                                        onClick={() => handleAnnuler(rdv.id)}
                                        className="flex items-center gap-1 text-rose-600 text-xs hover:text-rose-700 font-bold transition-colors">
                                        <XCircle className="h-4 w-4" />
                                        <span>Annuler ce RDV</span>
                                    </button>
                                )}
                                {rdv.statut === 'en_attente' && (
                                    <div className="flex items-center gap-3">
                                        <Link
                                            to={`/patient/paiement/${rdv.id}`}
                                            className="flex items-center gap-1.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-4 py-2 rounded-xl text-xs shadow-md shadow-amber-500/10 active:scale-[0.98] transition-all">
                                            <CreditCard className="h-3.5 w-3.5" />
                                            <span>Payer</span>
                                        </Link>
                                        <button
                                            onClick={() => handleAnnuler(rdv.id)}
                                            className="text-slate-400 hover:text-rose-600 text-xs font-semibold transition-colors">
                                            Annuler
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default MesRendezVous;