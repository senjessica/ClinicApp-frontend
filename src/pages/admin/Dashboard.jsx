import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import Navbar from '../../components/layout/Navbar';
import { Users, User, Calendar, CreditCard, LayoutDashboard, Stethoscope, Clock, ShieldCheck, Plus, ArrowRight, Table } from 'lucide-react';

const AdminDashboard = () => {
    const { user } = useAuth();
    const [stats, setStats]     = useState(null);
    const [rdvs, setRdvs]       = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [statsRes, rdvsRes] = await Promise.all([
                    api.get('/admin/dashboard'),
                    api.get('/admin/rendez-vous'),
                ]);
                setStats(statsRes.data);
                setRdvs(rdvsRes.data);
            } catch (e) {
                console.error(e);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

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

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <Navbar />

            <div className="flex-grow max-w-7xl mx-auto px-4 py-8 w-full">

                {/* Header Banner */}
                <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-indigo-600 to-indigo-700 text-white rounded-3xl p-8 mb-8 shadow-lg">
                    <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:20px_20px]"></div>
                    <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white rounded-full blur-[80px] opacity-15"></div>
                    <div className="relative">
                        <h1 className="text-3xl font-extrabold mb-1 tracking-tight">
                            Bonjour, {user?.prenom} 👋
                        </h1>
                        <p className="text-blue-100 text-sm">
                            Administration de la clinique — Suivi global des performances, des paiements et des plannings de consultations
                        </p>
                    </div>
                </div>

                {/* Stats */}
                {loading ? (
                    <div className="text-center py-12 text-slate-400 font-medium">
                        Chargement des statistiques de l'administration...
                    </div>
                ) : (
                    <>
                        {/* Stats Grid */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 flex items-center gap-4">
                                <div className="p-3.5 rounded-xl bg-blue-50 text-blue-600">
                                    <Users className="h-6 w-6" />
                                </div>
                                <div>
                                    <div className="text-2xl font-black text-slate-800">{stats?.total_patients}</div>
                                    <div className="text-slate-450 text-[10px] font-bold uppercase tracking-wider">Patients</div>
                                </div>
                            </div>
                            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 flex items-center gap-4">
                                <div className="p-3.5 rounded-xl bg-purple-50 text-purple-600">
                                    <Stethoscope className="h-6 w-6" />
                                </div>
                                <div>
                                    <div className="text-2xl font-black text-slate-800">{stats?.total_medecins}</div>
                                    <div className="text-slate-455 text-[10px] font-bold uppercase tracking-wider">Médecins</div>
                                </div>
                            </div>
                            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 flex items-center gap-4">
                                <div className="p-3.5 rounded-xl bg-emerald-50 text-emerald-600">
                                    <Calendar className="h-6 w-6" />
                                </div>
                                <div>
                                    <div className="text-2xl font-black text-slate-800">{stats?.total_rdv}</div>
                                    <div className="text-slate-460 text-[10px] font-bold uppercase tracking-wider">Total RDV</div>
                                </div>
                            </div>
                            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 flex items-center gap-4">
                                <div className="p-3.5 rounded-xl bg-amber-50 text-amber-600">
                                    <CreditCard className="h-6 w-6" />
                                </div>
                                <div>
                                    <div className="text-xl font-black text-slate-850">{stats?.total_paiements?.toLocaleString()} F</div>
                                    <div className="text-slate-465 text-[10px] font-bold uppercase tracking-wider">Paiements</div>
                                </div>
                            </div>
                        </div>

                        {/* Stats RDV details */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                            <div className="bg-amber-50/50 border border-amber-100 rounded-2xl p-4 flex justify-between items-center text-sm">
                                <span className="text-amber-800 font-bold">⏳ En attente de paiement</span>
                                <span className="text-xl font-extrabold text-amber-700">{stats?.rdv_en_attente}</span>
                            </div>
                            <div className="bg-emerald-50/50 border border-emerald-100 rounded-2xl p-4 flex justify-between items-center text-sm">
                                <span className="text-emerald-800 font-bold">✅ Rendez-vous confirmés</span>
                                <span className="text-xl font-extrabold text-emerald-700">{stats?.rdv_confirmes}</span>
                            </div>
                            <div className="bg-rose-50/50 border border-rose-100 rounded-2xl p-4 flex justify-between items-center text-sm">
                                <span className="text-rose-800 font-bold">❌ Rendez-vous annulés</span>
                                <span className="text-xl font-extrabold text-rose-700">{stats?.rdv_annules}</span>
                            </div>
                        </div>

                        {/* Actions rapides */}
                        <h2 className="text-lg font-bold text-slate-800 mb-4">
                            Actions administratives
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                            <Link to="/admin/medecins"
                                className="bg-white rounded-2xl border border-slate-100 p-5 flex items-center gap-4 hover:-translate-y-1 hover:shadow-md transition-all duration-300 group">
                                <div className="p-3.5 rounded-xl bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-colors duration-300">
                                    <Stethoscope className="h-5 w-5" />
                                </div>
                                <div className="flex-grow">
                                    <h3 className="font-bold text-slate-800 text-sm">Gérer les médecins</h3>
                                    <p className="text-slate-400 text-xs mt-0.5">Ajouter, modifier ou supprimer</p>
                                </div>
                                <ArrowRight className="h-4 w-4 text-slate-300 group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <Link to="/admin/creneaux"
                                 className="bg-white rounded-2xl border border-slate-100 p-5 flex items-center gap-4 hover:-translate-y-1 hover:shadow-md transition-all duration-300 group">
                                <div className="p-3.5 rounded-xl bg-amber-50 text-amber-600 group-hover:bg-amber-600 group-hover:text-white transition-colors duration-300">
                                    <Clock className="h-5 w-5" />
                                </div>
                                <div className="flex-grow">
                                    <h3 className="font-bold text-slate-800 text-sm">Gérer les créneaux</h3>
                                    <p className="text-slate-400 text-xs mt-0.5">Disponibilités des médecins</p>
                                </div>
                                <ArrowRight className="h-4 w-4 text-slate-300 group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <Link to="/admin/specialites"
                                className="bg-white rounded-2xl border border-slate-100 p-5 flex items-center gap-4 hover:-translate-y-1 hover:shadow-md transition-all duration-300 group">
                                <div className="p-3.5 rounded-xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                                    <LayoutDashboard className="h-5 w-5" />
                                </div>
                                <div className="flex-grow">
                                    <h3 className="font-bold text-slate-800 text-sm">Gérer les spécialités</h3>
                                    <p className="text-slate-400 text-xs mt-0.5">Frais et libellés médicaux</p>
                                </div>
                                <ArrowRight className="h-4 w-4 text-slate-300 group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <Link to="/admin/patients"
                                className="bg-white rounded-2xl border border-slate-100 p-5 flex items-center gap-4 hover:-translate-y-1 hover:shadow-md transition-all duration-300 group">
                                <div className="p-3.5 rounded-xl bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300">
                                    <Users className="h-5 w-5" />
                                </div>
                                <div className="flex-grow">
                                    <h3 className="font-bold text-slate-800 text-sm">Gérer les patients</h3>
                                    <p className="text-slate-400 text-xs mt-0.5">Dossiers de santé des patients</p>
                                </div>
                                <ArrowRight className="h-4 w-4 text-slate-300 group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <Link to="/admin/secretaires"
                                className="bg-white rounded-2xl border border-slate-100 p-5 flex items-center gap-4 hover:-translate-y-1 hover:shadow-md transition-all duration-300 group">
                                <div className="p-3.5 rounded-xl bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-colors duration-300">
                                    <User className="h-5 w-5" />
                                </div>
                                <div className="flex-grow">
                                    <h3 className="font-bold text-slate-800 text-sm">Gérer les secrétaires</h3>
                                    <p className="text-slate-400 text-xs mt-0.5">Droits d'édition et secrétariat</p>
                                </div>
                                <ArrowRight className="h-4 w-4 text-slate-300 group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>

                        {/* Derniers RDV */}
                        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
                            <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-1.5">
                                <Table className="h-5 w-5 text-blue-600" />
                                Derniers rendez-vous enregistrés
                            </h2>
                            {rdvs.length === 0 ? (
                                <p className="text-center text-slate-450 py-8 font-semibold">
                                    Aucun rendez-vous enregistré
                                </p>
                            ) : (
                                <div className="overflow-x-auto">
                                    <table className="w-full text-slate-700 text-sm border-collapse">
                                        <thead>
                                            <tr className="border-b border-slate-100 text-slate-400 text-left text-xs uppercase font-semibold">
                                                <th className="py-3 px-4">Référence</th>
                                                <th className="py-3 px-4">Patient</th>
                                                <th className="py-3 px-4">Médecin</th>
                                                <th className="py-3 px-4">Spécialité</th>
                                                <th className="py-3 px-4">Date</th>
                                                <th className="py-3 px-4">Heure</th>
                                                <th className="py-3 px-4">Statut</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {rdvs.slice(0, 10).map(rdv => (
                                                <tr key={rdv.id}
                                                    className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors duration-150">
                                                    <td className="py-3.5 px-4 font-mono text-xs text-slate-500">
                                                         {rdv.reference_rdv??'N/A'}
                                                    </td>
                                                    <td className="py-3.5 px-4 font-bold text-slate-800">
                                                        {rdv.patient?.prenom} {rdv.patient?.nom}
                                                    </td>
                                                    <td className="py-3.5 px-4 font-medium text-slate-800">
                                                        Dr. {rdv.medecin?.prenom} {rdv.medecin?.nom}
                                                    </td>
                                                    <td className="py-3.5 px-4 text-xs">
                                                        <span className="bg-slate-100 px-2.5 py-0.5 rounded-full text-slate-600 font-semibold">
                                                            {rdv.specialite_medecin?.nom || rdv.medecin?.specialite?.nom || 'Généraliste'}
                                                        </span>
                                                    </td>
                                                    <td className="py-3.5 px-4 text-slate-500 font-semibold">{rdv.appointment_date}</td>
                                                    <td className="py-3.5 px-4 text-slate-500 font-semibold">{rdv.appointment_heure}</td>
                                                    <td className="py-3.5 px-4 text-xs">
                                                        <span className={`px-2.5 py-1 rounded-full font-bold border ${statutColor(rdv.statut)}`}>
                                                            {statutLabel(rdv.statut)}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;