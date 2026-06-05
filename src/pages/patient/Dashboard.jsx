import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import Navbar from '../../components/layout/Navbar';
import { CalendarRange, CheckCircle2, Clock, Calendar, User, AlertCircle, ArrowRight } from 'lucide-react';

const PatientDashboard = () => {
    const { user } = useAuth();
    const [rdvs, setRdvs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchRdvs = async () => {
            try {
                const res = await api.get('/rendez-vous/mes-rdv');
                setRdvs(res.data);
            } catch (e) {
                console.error(e);
            } finally {
                setLoading(false);
            }
        };
        fetchRdvs();
    }, []);

    const statutColor = (statut) => {
        if (statut === 'confirme') return 'bg-emerald-50 text-emerald-700 border-emerald-200/50';
        if (statut === 'annule') return 'bg-rose-50 text-rose-700 border-rose-200/50';
        return 'bg-amber-50 text-amber-700 border-amber-200/50';
    };

    const statutLabel = (statut) => {
        if (statut === 'confirme') return 'Confirmé';
        if (statut === 'annule') return 'Annulé';
        return 'En attente';
    };

    const prochainRdv = rdvs.find(r => r.statut !== 'annule');

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <Navbar />

            <div className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">

                {/* Accueil Banner */}
                <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-indigo-600 to-indigo-700 text-white rounded-3xl p-8 mb-8 shadow-lg shadow-indigo-500/10">
                    <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:20px_20px]"></div>
                    <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white rounded-full blur-[80px] opacity-15"></div>
                    <div className="relative">
                        <h1 className="text-3xl font-extrabold mb-2 tracking-tight">
                            Bonjour, {user?.prenom} 👋
                        </h1>
                        <p className="text-blue-100 text-sm sm:text-base font-medium max-w-xl">
                            Bienvenue dans votre espace patient personnel ClinicApp. Retrouvez vos informations médicales en toute sécurité.
                        </p>
                        <div className="inline-block mt-4 bg-white/10 backdrop-blur-sm border border-white/20 px-3.5 py-1 rounded-xl text-xs font-semibold text-blue-200">
                            Identifiant Patient : {user?.reference_pat}
                        </div>
                    </div>
                </div>

                {/* Cartes stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex items-center gap-4">
                        <div className="p-3.5 rounded-xl bg-blue-50 text-blue-600">
                            <CalendarRange className="h-6 w-6" />
                        </div>
                        <div>
                            <div className="text-2xl font-bold text-slate-800">
                                {rdvs.length}
                            </div>
                            <div className="text-slate-400 text-xs font-medium uppercase tracking-wide">Total RDV</div>
                        </div>
                    </div>
                    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex items-center gap-4">
                        <div className="p-3.5 rounded-xl bg-emerald-50 text-emerald-600">
                            <CheckCircle2 className="h-6 w-6" />
                        </div>
                        <div>
                            <div className="text-2xl font-bold text-slate-800">
                                {rdvs.filter(r => r.statut === 'confirmer' || r.statut === 'confirme').length}
                            </div>
                            <div className="text-slate-400 text-xs font-medium uppercase tracking-wide">RDV Confirmés</div>
                        </div>
                    </div>
                    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex items-center gap-4">
                        <div className="p-3.5 rounded-xl bg-amber-50 text-amber-600">
                            <Clock className="h-6 w-6" />
                        </div>
                        <div>
                            <div className="text-2xl font-bold text-slate-800">
                                {rdvs.filter(r => r.statut === 'en_attente').length}
                            </div>
                            <div className="text-slate-400 text-xs font-medium uppercase tracking-wide">RDV En attente</div>
                        </div>
                    </div>
                </div>

                {/* Prochain RDV */}
                {prochainRdv && (
                    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mb-8">
                        <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2 pb-2 border-b border-slate-100">
                            <AlertCircle className="h-5 w-5 text-blue-600" />
                            Prochain rendez-vous
                        </h2>
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div className="flex items-start sm:items-center gap-4">
                                <div className="h-14 w-14 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-500 text-white flex items-center justify-center text-lg font-bold uppercase shadow-sm">
                                    Dr
                                </div>
                                <div>
                                    <p className="font-bold text-slate-800">
                                        Dr. {prochainRdv.medecin?.prenom} {prochainRdv.medecin?.nom}
                                    </p>
                                    <p className="text-slate-400 text-xs font-medium">
                                        {prochainRdv.medecin?.specialite?.nom}
                                    </p>
                                    <p className="text-blue-600 font-semibold text-sm mt-1">
                                        📅 Le {prochainRdv.appointment_date} à {prochainRdv.appointment_heure}
                                    </p>
                                    <p className="text-slate-500 text-xs mt-1 bg-slate-50 border border-slate-100 rounded-lg px-2.5 py-1 inline-block">
                                        Motif : {prochainRdv.motif || '—'}
                                    </p>
                                </div>
                            </div>
                            <span className={`px-4 py-1.5 rounded-full text-xs font-bold border self-start sm:self-center ${statutColor(prochainRdv.statut)}`}>
                                {statutLabel(prochainRdv.statut)}
                            </span>
                        </div>
                    </div>
                )}

                {/* Message si aucun RDV */}
                {!loading && rdvs.length === 0 && (
                    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-10 mb-8 text-center max-w-lg mx-auto">
                        <div className="h-16 w-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
                            📅
                        </div>
                        <h3 className="text-lg font-bold text-slate-800 mb-1">Aucun rendez-vous</h3>
                        <p className="text-slate-400 text-sm mb-6">
                            Vous n'avez aucun rendez-vous planifié pour le moment.
                        </p>
                        <Link to="/patient/rendez-vous"
                            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl font-semibold shadow-md shadow-blue-500/10 hover:shadow-blue-500/20 active:scale-[0.98] transition-all">
                            <span>Prendre mon premier RDV</span>
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>
                )}

                {/* Actions rapides */}
                <h2 className="text-lg font-bold text-slate-800 mb-4">
                    Actions rapides
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Link to="/patient/rendez-vous"
                        className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex items-center gap-4 hover:-translate-y-1 hover:shadow-md transition-all duration-300 group">
                        <div className="p-4 rounded-xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                            <Calendar className="h-6 w-6" />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-800">Prendre un RDV</h3>
                            <p className="text-slate-400 text-xs mt-0.5">
                                Choisissez votre médecin et planifiez votre créneau
                            </p>
                        </div>
                    </Link>

                    <Link to="/patient/mes-rdv"
                        className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex items-center gap-4 hover:-translate-y-1 hover:shadow-md transition-all duration-300 group">
                        <div className="p-4 rounded-xl bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300">
                            <CalendarRange className="h-6 w-6" />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-800">Mes rendez-vous</h3>
                            <p className="text-slate-400 text-xs mt-0.5">
                                Consultez l'historique et gérez vos consultations
                            </p>
                        </div>
                    </Link>

                    <Link to="/patient/profil"
                        className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex items-center gap-4 hover:-translate-y-1 hover:shadow-md transition-all duration-300 group">
                        <div className="p-4 rounded-xl bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-colors duration-300">
                            <User className="h-6 w-6" />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-800">Mon profil</h3>
                            <p className="text-slate-400 text-xs mt-0.5">
                                Mettez à jour vos coordonnées et dossiers médicaux
                            </p>
                        </div>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default PatientDashboard;