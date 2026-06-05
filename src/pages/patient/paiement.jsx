import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import Navbar from '../../components/layout/Navbar';
import { CreditCard, Check, ShieldCheck, Phone, ArrowLeft, ArrowRight, HelpCircle, CheckCircle2, AlertCircle } from 'lucide-react';

const Paiement = () => {
    const { rdv_id } = useParams();
    const navigate   = useNavigate();

    const [rdv, setRdv]           = useState(null);
    const [loading, setLoading]   = useState(true);
    const [paying, setPaying]     = useState(false);
    const [success, setSuccess]   = useState('');
    const [error, setError]       = useState('');
    const [numero, setNumero]     = useState('');
    const [etape, setEtape]       = useState(1);

    useEffect(() => {
        const fetchRdv = async () => {
            try {
                const res = await api.get('/rendez-vous/mes-rdv');
                const rdvTrouve = res.data.find(r => r.id == rdv_id);
                if (!rdvTrouve) {
                    setError('Rendez-vous introuvable');
                    return;
                }
                setRdv(rdvTrouve);
            } catch (e) {
                setError('Erreur chargement');
            } finally {
                setLoading(false);
            }
        };
        fetchRdv();
    }, [rdv_id]);

    const handlePayer = async (e) => {
        e.preventDefault();
        setError('');
        setPaying(true);

        try {
            const res = await api.post('/paiements/initier', {
                rendez_vous_id: rdv_id,
                numero_mtn:     numero,
            });

            setSuccess(res.data.message);
            setEtape(3);

            setTimeout(() => {
                navigate('/patient/mes-rdv');
            }, 3000);

        } catch (err) {
            setError(err.response?.data?.message || 'Erreur paiement');
        } finally {
            setPaying(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-50 flex flex-col">
                <Navbar />
                <div className="flex-grow flex justify-center items-center py-20">
                    <p className="text-slate-400 font-medium">Chargement du dossier de paiement...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <Navbar />

            <div className="flex-grow max-w-lg mx-auto px-4 py-8 w-full">

                {/* Header */}
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-3xl p-6 mb-8 shadow-md">
                    <h1 className="text-2xl font-bold mb-1 flex items-center gap-2">
                        <CreditCard className="h-6 w-6" />
                        Paiement du rendez-vous
                    </h1>
                    <p className="text-blue-150 text-sm">
                        Confirmez votre réservation médicale via MTN Mobile Money
                    </p>
                </div>

                {/* Étapes (Stepper) */}
                <div className="flex items-center justify-center gap-2 mb-8">
                    {[
                        { num: 1, label: 'Récap' },
                        { num: 2, label: 'Paiement' },
                        { num: 3, label: 'Statut' },
                    ].map((e, i) => (
                        <div key={e.num} className="flex items-center gap-2">
                            <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border transition-all duration-300
                                ${etape >= e.num
                                    ? 'bg-blue-600 text-white border-blue-600 shadow-sm shadow-blue-500/10'
                                    : 'bg-white text-slate-400 border-slate-200'
                                }`}>
                                {etape > e.num ? <Check className="h-4 w-4" /> : e.num}
                            </div>
                            <span className={`text-xs font-semibold ${etape >= e.num ? 'text-slate-800' : 'text-slate-400'}`}>
                                {e.label}
                            </span>
                            {i < 2 && (
                                <div className={`w-6 h-0.5 rounded-full ${etape > e.num ? 'bg-blue-600' : 'bg-slate-200'}`} />
                            )}
                        </div>
                    ))}
                </div>

                {/* Messages d'erreur */}
                {error && (
                    <div className="flex items-center gap-2 bg-rose-50 text-rose-700 border border-rose-100 px-4 py-3 rounded-2xl mb-6 text-sm">
                        <AlertCircle className="h-4.5 w-4.5 shrink-0" />
                        <span>{error}</span>
                    </div>
                )}

                {/* Étape 1 — Récapitulatif */}
                {etape === 1 && rdv && (
                    <div className="bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/40 p-6 space-y-6">
                        <div>
                            <h2 className="font-bold text-slate-800 text-base mb-1">
                                Récapitulatif du rendez-vous
                            </h2>
                            <p className="text-slate-400 text-xs">
                                Veuillez vérifier les informations avant de procéder
                            </p>
                        </div>

                        <div className="space-y-3.5 text-sm">
                            <div className="flex justify-between py-2 border-b border-slate-100">
                                <span className="text-slate-400">Médecin</span>
                                <span className="font-semibold text-slate-800">
                                    Dr. {rdv.medecin?.prenom} {rdv.medecin?.nom}
                                </span>
                            </div>
                            <div className="flex justify-between py-2 border-b border-slate-100">
                                <span className="text-slate-400">Spécialité</span>
                                <span className="font-semibold text-slate-850">
                                    {rdv.medecin?.specialite?.nom}
                                </span>
                            </div>
                            <div className="flex justify-between py-2 border-b border-slate-100">
                                <span className="text-slate-400">Date & Heure</span>
                                <span className="font-semibold text-slate-850">
                                    Le {rdv.appointment_date} à {rdv.appointment_heure}
                                </span>
                            </div>
                            <div className="flex justify-between py-2 border-b border-slate-100">
                                <span className="text-slate-400">Motif</span>
                                <span className="font-semibold text-slate-800 italic">
                                    {rdv.motif || '—'}
                                </span>
                            </div>
                            <div className="flex justify-between items-center py-4 bg-blue-50/50 rounded-2xl px-4 border border-blue-100/30 mt-4">
                                <span className="font-bold text-slate-700">
                                    Total à payer
                                </span>
                                <span className="font-extrabold text-blue-600 text-2xl">
                                    {rdv.medecin?.specialite?.prix?.toLocaleString()} FCFA
                                </span>
                            </div>
                        </div>

                        <button
                            onClick={() => setEtape(2)}
                            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white py-3.5 rounded-2xl font-bold transition-all shadow-md active:scale-[0.98] flex items-center justify-center gap-2 group">
                            <span>Procéder au paiement</span>
                            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                )}

                {/* Étape 2 — Paiement MTN */}
                {etape === 2 && (
                    <div className="bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/40 p-6 space-y-6">
                        <div>
                            <h2 className="font-bold text-slate-800 text-base mb-1 flex items-center gap-1.5">
                                <span className="h-2 w-2 rounded-full bg-amber-500"></span>
                                MTN Mobile Money
                            </h2>
                            <p className="text-slate-400 text-xs">
                                Saisissez votre numéro de téléphone pour recevoir la facture
                            </p>
                        </div>

                        {/* Logo MTN (Golden Styled) */}
                        <div className="bg-gradient-to-br from-amber-400 to-amber-500 rounded-2xl p-5 text-center shadow-sm relative overflow-hidden">
                            <div className="absolute right-0 top-0 w-24 h-24 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-lg"></div>
                            <div className="text-slate-900 font-extrabold text-lg tracking-wider">
                                mtn mobile money
                            </div>
                            <div className="text-[10px] text-slate-850 font-bold uppercase tracking-widest mt-1">
                                Cameroon Portal
                            </div>
                        </div>

                        <form onSubmit={handlePayer} className="space-y-5">
                            <div>
                                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                                    Numéro de Téléphone MTN
                                </label>
                                <div className="flex gap-2">
                                    <div className="bg-slate-100 border border-slate-200 rounded-xl px-4 py-2.5 text-slate-600 font-bold text-sm flex items-center">
                                        +237
                                    </div>
                                    <div className="relative flex-grow">
                                        <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                                            <Phone className="h-4.5 w-4.5" />
                                        </span>
                                        <input
                                            type="tel"
                                            value={numero}
                                            onChange={(e) => setNumero(e.target.value)}
                                            required
                                            placeholder="6XX XXX XXX"
                                            maxLength={9}
                                            className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all font-semibold"
                                        />
                                    </div>
                                </div>
                                <p className="text-[10px] text-slate-400 mt-1">
                                    Format attendu : 9 chiffres (ex: 670250925 ou 652341207)
                                </p>
                            </div>

                            {/* Montant récapitulatif */}
                            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex justify-between items-center text-sm">
                                <span className="text-slate-500">Montant total</span>
                                <span className="font-extrabold text-blue-600 text-lg">
                                    {rdv?.medecin?.specialite?.prix?.toLocaleString()} FCFA
                                </span>
                            </div>

                            {/* Instructions MTN */}
                            <div className="bg-slate-50 border border-slate-100/50 rounded-2xl p-4 text-xs text-slate-600 space-y-2">
                                <p className="font-bold text-slate-800 flex items-center gap-1">
                                    <HelpCircle className="h-3.5 w-3.5 text-blue-600" />
                                    Comment valider votre paiement :
                                </p>
                                <ol className="list-decimal list-inside space-y-1 pl-1.5 font-medium text-slate-500">
                                    <li>Saisissez votre numéro MTN ci-dessus.</li>
                                    <li>Cliquez sur le bouton "Confirmer et Payer".</li>
                                    <li>Validez la notification push reçue sur votre mobile.</li>
                                    <li>Entrez votre code secret PIN MTN pour approuver.</li>
                                </ol>
                            </div>

                            <div className="flex gap-3 pt-2">
                                <button
                                    type="button"
                                    onClick={() => setEtape(1)}
                                    className="flex-1 border border-slate-200 text-slate-700 hover:bg-slate-50 py-3 rounded-xl font-bold text-sm transition-all active:scale-[0.98]">
                                    Retour
                                </button>
                                <button
                                    type="submit"
                                    disabled={paying}
                                    className="flex-1 bg-amber-500 hover:bg-amber-600 text-slate-950 py-3 rounded-xl font-extrabold text-sm transition-all shadow-md shadow-amber-500/10 active:scale-[0.98] disabled:opacity-50">
                                    {paying ? 'Traitement en cours...' : 'Confirmer et Payer'}
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                {/* Étape 3 — Confirmation */}
                {etape === 3 && (
                    <div className="bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/40 p-8 text-center space-y-6 animate-scaleUp">
                        <div className="inline-flex h-16 w-16 bg-emerald-50 text-emerald-600 rounded-full items-center justify-center text-3xl shadow-sm border border-emerald-100">
                            <CheckCircle2 className="h-8 w-8 text-emerald-600" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-black text-emerald-600 mb-1">
                                Paiement validé !
                            </h2>
                            <p className="text-slate-500 text-sm font-semibold">
                                {success}
                            </p>
                            <p className="text-slate-400 text-xs mt-1">
                                Votre rendez-vous est maintenant officiellement confirmé. Redirection vers vos rendez-vous...
                            </p>
                        </div>
                        <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 text-xs text-slate-500 font-semibold flex items-center gap-2 justify-center">
                            <ShieldCheck className="h-4.5 w-4.5 text-emerald-600 shrink-0" />
                            <span>Un SMS de validation vous a été envoyé par MTN.</span>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Paiement;