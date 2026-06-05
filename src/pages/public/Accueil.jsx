import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import { 
    Calendar, 
    UserCheck, 
    Pill, 
    ArrowRight, 
    ShieldCheck, 
    HeartPulse,
    Clock,
    PhoneCall,
    MapPin,
    Mail,
    Star,
    HelpCircle,
    ChevronDown,
    ChevronUp,
    Stethoscope,
    Activity,
    Eye,
    Award
} from 'lucide-react';

const Accueil = () => {
    const [activeFaq, setActiveFaq] = useState(null);

    const toggleFaq = (index) => {
        setActiveFaq(activeFaq === index ? null : index);
    };

    const stats = [
        { chiffre: '15k+', label: 'Patients soignés' },
        { chiffre: '25+', label: 'Médecins spécialistes' },
        { chiffre: '12+', label: 'Années d’expérience' },
        { chiffre: '99.8%', label: 'Satisfaction patient' }
    ];

    const specialites = [
        { nom: 'Cardiologie', desc: 'Consultations cardiaques et ECG', icon: <HeartPulse className="h-6 w-6 text-rose-500" /> },
        { nom: 'Pédiatrie', desc: 'Santé et soins pour nourrissons et enfants', icon: <UserCheck className="h-6 w-6 text-emerald-500" /> },
        { nom: 'Gynécologie', desc: 'Suivi de grossesse et gynécologie médicale', icon: <Activity className="h-6 w-6 text-indigo-500" /> },
        { nom: 'Ophtalmologie', desc: 'Bilan de vision et chirurgie oculaire', icon: <Eye className="h-6 w-6 text-amber-500" /> },
        { nom: 'Médecine Générale', desc: 'Soins de santé primaires et prévention', icon: <Stethoscope className="h-6 w-6 text-blue-500" /> },
        { nom: 'Radiologie / Imagerie', desc: 'Échographie, radiographie et scanners', icon: <Award className="h-6 w-6 text-purple-500" /> }
    ];

    const medecins = [
        { nom: 'Dr. Sarah Koné', spec: 'Pédiatrie', experience: '8 ans exp.', initiales: 'SK', bg: 'from-emerald-50 to-teal-50 text-emerald-700' },
        { nom: 'Dr. Marc Dubois', spec: 'Cardiologie', experience: '15 ans exp.', initiales: 'MD', bg: 'from-rose-50 to-orange-50 text-rose-700' },
        { nom: 'Dr. Jean-Pierre Yao', spec: 'Médecine Générale', experience: '12 ans exp.', initiales: 'JY', bg: 'from-blue-50 to-indigo-50 text-blue-700' }
    ];

    const temoignages = [
        { nom: 'Mariam Diop', role: 'Patient Pédiatrie', texte: 'Le service de prise de rendez-vous en ligne m\'a fait gagner un temps précieux pour mes enfants. Les médecins sont à l\'écoute.', note: 5 },
        { nom: 'Koffi Kouamé', role: 'Patient Cardiologie', texte: 'Une clinique moderne avec des praticiens de haut niveau. J\'ai pu obtenir mes rapports de consultation rapidement.', note: 5 },
        { nom: 'Awa Traoré', role: 'Patient Médecine Générale', texte: 'Très bonne expérience, accueil chaleureux et suivi exceptionnel. L\'équipe administrative est très réactive.', note: 5 }
    ];

    const faqs = [
        { q: 'Comment prendre un rendez-vous en ligne ?', a: 'C\'est simple : créez un compte ou connectez-vous, puis accédez à la section "Prendre un rendez-vous". Choisissez la spécialité, le médecin et le créneau horaire qui vous convient.' },
        { q: 'Quels documents dois-je apporter lors de la consultation ?', a: 'Veuillez apporter votre carte d\'identité nationale ou passeport, vos anciens examens de laboratoire ou radiologies, ainsi que votre carnet de santé si nécessaire.' },
        { q: 'Quels sont les modes de paiement acceptés pour les consultations ?', a: 'Nous acceptons les paiements mobiles (MTN Mobile Money, Orange Money) pour les prises de rendez-vous en ligne, ainsi que les espèces et chèques directement au secrétariat.' },
        { q: 'Puis-je annuler ou reporter un rendez-vous ?', a: 'Oui, vous pouvez annuler votre rendez-vous depuis votre espace personnel jusqu\'à 24 heures à l\'avance pour obtenir un report ou un remboursement.' }
    ];

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <Navbar />

            {/* Hero Section */}
            <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-blue-900 text-white py-28 px-4">
                <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]"></div>
                <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500 rounded-full blur-[120px] opacity-20 pointer-events-none"></div>

                <div className="relative max-w-5xl mx-auto text-center">
                    <div className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-md border border-white/15 px-4 py-1.5 rounded-full text-xs font-semibold text-blue-200 mb-6 tracking-wide uppercase">
                        <ShieldCheck className="h-4 w-4 text-emerald-400" />
                        Plateforme Médicale Sécurisée
                    </div>
                    <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-6 bg-gradient-to-r from-white via-slate-100 to-blue-200 bg-clip-text text-transparent leading-tight">
                        Votre santé, <br className="sm:hidden" />notre priorité absolue
                    </h1>
                    <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed font-normal">
                        Prenez rendez-vous en ligne avec nos spécialistes, consultez vos dossiers de santé et accédez à un parcours de soins modernisé.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                        <Link to="/register"
                            className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-3.5 rounded-2xl font-bold transition-all duration-300 shadow-lg shadow-blue-500/20 active:scale-[0.98] flex items-center justify-center gap-2 group">
                            <span>Prendre un RDV</span>
                            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <Link to="/login"
                            className="w-full sm:w-auto border border-white/20 bg-white/5 hover:bg-white/10 text-white px-8 py-3.5 rounded-2xl font-bold transition-all duration-300 backdrop-blur-sm flex items-center justify-center">
                            Se connecter
                        </Link>
                    </div>
                </div>
            </div>

            {/* Statistiques rapides */}
            <div className="relative z-10 -mt-12 max-w-5xl mx-auto px-4 w-full">
                <div className="bg-white rounded-3xl border border-slate-100 shadow-xl p-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                    {stats.map((stat, idx) => (
                        <div key={idx} className={idx < 3 ? 'border-r border-slate-100/80 pr-2 last:border-0' : ''}>
                            <div className="text-3xl font-black text-blue-600 mb-1">{stat.chiffre}</div>
                            <div className="text-slate-400 text-xs font-bold uppercase tracking-wider">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Services en ligne */}
            <div className="max-w-7xl mx-auto px-4 py-20 w-full">
                <div className="text-center max-w-xl mx-auto mb-16">
                    <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-4">
                        Nos services digitaux
                    </h2>
                    <p className="text-slate-500 text-sm sm:text-base">
                        Une gestion simplifiée pour un parcours patient fluide, autonome et sécurisé.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { 
                            icon: <Calendar className="h-8 w-8 text-blue-600" />, 
                            titre: 'Prise de RDV rapide', 
                            desc: 'Réservez votre consultation en ligne 24h/24 en fonction des créneaux disponibles.',
                            bg: 'bg-blue-50/50'
                        },
                        { 
                            icon: <UserCheck className="h-8 w-8 text-emerald-600" />, 
                            titre: 'Médecins qualifiés', 
                            desc: 'Sélectionnez des médecins spécialistes agréés et accédez à leurs profils.',
                            bg: 'bg-emerald-50/50'
                        },
                        { 
                            icon: <Pill className="h-8 w-8 text-indigo-600" />, 
                            titre: 'Suivi médical complet', 
                            desc: 'Consultez l\'historique de vos rendez-vous et vos motifs de consultation.',
                            bg: 'bg-indigo-50/50'
                        },
                    ].map((service, i) => (
                        <div key={i}
                            className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center">
                            <div className={`p-4 rounded-2xl ${service.bg} mb-6`}>
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-bold text-slate-800 mb-3">
                                {service.titre}
                            </h3>
                            <p className="text-slate-500 text-sm leading-relaxed">{service.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Section A Propos de la clinique */}
            <div className="bg-white border-y border-slate-100 py-20 w-full">
                <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <div className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-bold mb-4">
                            🏢 Qui sommes-nous ?
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-6 tracking-tight">
                            Une infrastructure de pointe au service de votre santé
                        </h2>
                        <p className="text-slate-600 leading-relaxed mb-6">
                            Fondée avec la vision d'offrir des soins de santé exceptionnels et accessibles, notre clinique intègre les technologies médicales les plus modernes au sein d'un espace chaleureux et sécurisant. Nos équipes s'engagent quotidiennement pour votre bien-être.
                        </p>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {[
                                { title: 'Soins personnalisés', text: 'Chaque patient bénéficie d\'une attention et d\'un parcours sur-mesure.' },
                                { title: 'Urgences 24h/7', text: 'Un service d\'accueil et de garde médicale prêt à intervenir à tout instant.' },
                                { title: 'Équipements récents', text: 'Des plateaux techniques d\'imagerie et de chirurgie de dernière génération.' },
                                { title: 'Équipe pluridisciplinaire', text: 'Des dizaines d\'experts collaborent pour un diagnostic précis.' }
                            ].map((val, idx) => (
                                <div key={idx} className="flex gap-2.5">
                                    <div className="h-5 w-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0 mt-0.5 text-xs">✓</div>
                                    <div>
                                        <h4 className="font-bold text-slate-800 text-sm">{val.title}</h4>
                                        <p className="text-slate-500 text-xs mt-0.5">{val.text}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    
                    <div className="relative">
                        <div className="absolute -top-4 -left-4 w-72 h-72 bg-blue-400 rounded-full blur-[80px] opacity-10 pointer-events-none"></div>
                        <div className="relative rounded-3xl overflow-hidden border border-slate-100 shadow-2xl">
                            <img src="/clinic_lobby.png" alt="Clinique Lobby" className="w-full h-auto object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent flex items-end p-6">
                                <div className="text-white">
                                    <p className="font-extrabold text-lg">Nos Nouveaux Locaux</p>
                                    <p className="text-xs text-slate-200">Visitez notre accueil principal modernisé</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Nos Spécialités */}
            <div className="max-w-7xl mx-auto px-4 py-20 w-full">
                <div className="text-center max-w-xl mx-auto mb-16">
                    <h2 className="text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
                        Nos spécialités médicales
                    </h2>
                    <p className="text-slate-500 text-sm sm:text-base">
                        Découvrez l'ensemble de nos domaines d'expertise pour répondre au mieux à vos besoins de santé.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {specialites.map((spec, idx) => (
                        <div key={idx} className="bg-white rounded-3xl border border-slate-100 p-6 flex gap-4 hover:shadow-md transition duration-300">
                            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 flex-shrink-0 self-start">
                                {spec.icon}
                            </div>
                            <div>
                                <h3 className="font-extrabold text-slate-800 text-base mb-1">{spec.nom}</h3>
                                <p className="text-slate-500 text-xs leading-relaxed">{spec.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Notre Équipe Médicale */}
            <div className="bg-slate-100/50 border-y border-slate-150 py-20 w-full">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center max-w-xl mx-auto mb-16">
                        <h2 className="text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
                            Rencontrez nos praticiens
                        </h2>
                        <p className="text-slate-500 text-sm sm:text-base">
                            Des professionnels expérimentés engagés dans une démarche d'écoute et de bienveillance.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {medecins.map((med, idx) => (
                            <div key={idx} className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm flex items-center gap-5 hover:-translate-y-1 transition duration-300">
                                <div className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${med.bg} flex items-center justify-center font-black text-lg`}>
                                    {med.initiales}
                                </div>
                                <div>
                                    <h3 className="font-extrabold text-slate-800 text-base">{med.nom}</h3>
                                    <p className="text-blue-600 text-xs font-bold mt-0.5">{med.spec}</p>
                                    <p className="text-slate-400 text-[10px] mt-1 font-semibold uppercase tracking-wider">{med.experience}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Horaires et Urgences */}
            <div className="max-w-7xl mx-auto px-4 py-20 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Horaires */}
                    <div className="bg-white rounded-3xl border border-slate-100 p-8 shadow-sm flex flex-col justify-between">
                        <div>
                            <h3 className="text-2xl font-black text-slate-850 mb-6 flex items-center gap-2">
                                <Clock className="h-6 w-6 text-blue-600" />
                                Heures d'ouverture
                            </h3>
                            <div className="space-y-4 text-sm">
                                {[
                                    { jour: 'Lundi - Vendredi', heure: '08:00 — 20:00' },
                                    { jour: 'Samedi', heure: '09:00 — 17:00' },
                                    { jour: 'Dimanche & Jours Fériés', heure: 'Urgences uniquement (24h/7)' }
                                ].map((h, i) => (
                                    <div key={i} className="flex justify-between border-b border-slate-50 pb-3 last:border-0 last:pb-0">
                                        <span className="font-bold text-slate-700">{h.jour}</span>
                                        <span className="text-slate-500 font-semibold">{h.heure}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <p className="text-xs text-slate-400 mt-6 italic">Les consultations nécessitent une prise de rendez-vous en ligne ou par téléphone.</p>
                    </div>

                    {/* Urgences */}
                    <div className="bg-gradient-to-br from-rose-600 via-rose-600 to-red-700 text-white rounded-3xl p-8 shadow-lg flex flex-col justify-between relative overflow-hidden">
                        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:16px_16px]"></div>
                        <div className="relative">
                            <span className="bg-white/20 border border-white/10 text-[10px] px-3 py-1 rounded-full font-bold uppercase tracking-wider inline-block mb-6">
                                Service d'urgence 24/7
                            </span>
                            <h3 className="text-3xl font-black mb-3">Besoin d'une assistance immédiate ?</h3>
                            <p className="text-rose-100 text-sm max-w-md mb-8">
                                Notre clinique dispose d'une équipe de garde médicale opérationnelle jour et nuit. Pour toute urgence vitale, contactez-nous directement.
                            </p>
                        </div>
                        <a href="tel:+22521001122" className="bg-white text-rose-600 font-black rounded-2xl py-4 px-6 flex items-center justify-center gap-3 text-lg hover:bg-rose-50 transition active:scale-[0.98] shadow-md shadow-rose-900/10 self-start w-full sm:w-auto">
                            <PhoneCall className="h-5 w-5" />
                            +225 21 00 11 22
                        </a>
                    </div>
                </div>
            </div>

            {/* Témoignages */}
            <div className="bg-white border-y border-slate-100 py-20 w-full">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center max-w-xl mx-auto mb-16">
                        <h2 className="text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
                            Ce que disent nos patients
                        </h2>
                        <p className="text-slate-500 text-sm sm:text-base">
                            Le bien-être de nos patients est notre priorité. Découvrez leurs retours d'expérience.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {temoignages.map((t, idx) => (
                            <div key={idx} className="bg-slate-50/50 rounded-3xl border border-slate-100 p-8 flex flex-col justify-between hover:shadow-sm transition">
                                <div>
                                    <div className="flex gap-1 mb-4 text-amber-400">
                                        {[...Array(t.note)].map((_, i) => (
                                            <Star key={i} className="h-4 w-4 fill-current" />
                                        ))}
                                    </div>
                                    <p className="text-slate-600 text-sm leading-relaxed italic mb-6">"{t.texte}"</p>
                                </div>
                                <div className="border-t border-slate-100 pt-4 flex items-center gap-3">
                                    <div className="h-9 w-9 bg-blue-100 text-blue-750 font-bold rounded-full flex items-center justify-center text-xs">
                                        {t.nom?.split(' ').map(n => n?.[0] || '').join('')}
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-800 text-xs">{t.nom}</p>
                                        <p className="text-slate-400 text-[10px]">{t.role}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* FAQ Accordion */}
            <div className="max-w-4xl mx-auto px-4 py-20 w-full">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-extrabold text-slate-900 mb-4 tracking-tight flex items-center justify-center gap-2">
                        <HelpCircle className="h-7 w-7 text-blue-600" />
                        Questions Fréquentes
                    </h2>
                    <p className="text-slate-500 text-sm sm:text-base">
                        Trouvez des réponses rapides aux questions courantes concernant le fonctionnement de notre clinique.
                    </p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, idx) => {
                        const isOpen = activeFaq === idx;
                        return (
                            <div key={idx} className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm transition-all duration-300">
                                <button
                                    onClick={() => toggleFaq(idx)}
                                    className="w-full px-6 py-4.5 text-left font-bold text-slate-800 flex justify-between items-center gap-4 hover:bg-slate-50/50 transition">
                                    <span>{faq.q}</span>
                                    {isOpen ? <ChevronUp className="h-5 w-5 text-slate-400 flex-shrink-0" /> : <ChevronDown className="h-5 w-5 text-slate-400 flex-shrink-0" />}
                                </button>
                                {isOpen && (
                                    <div className="px-6 pb-5 pt-1 text-slate-600 text-sm leading-relaxed border-t border-slate-55 animate-fade-in">
                                        {faq.a}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Contact et Plan d'accès */}
            <div className="bg-slate-900 text-slate-400 py-20 w-full border-t border-slate-850">
                <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Contacts */}
                    <div className="lg:col-span-1 space-y-6">
                        <div className="flex items-center gap-2.5">
                            <HeartPulse className="h-6 w-6 text-blue-500" />
                            <span className="text-white font-black text-xl">ClinicApp</span>
                        </div>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Nous veillons à votre santé en alliant professionnalisme, technologies numériques et écoute bienveillante.
                        </p>
                        
                        <div className="space-y-3.5 text-sm pt-4">
                            <div className="flex items-center gap-3">
                                <MapPin className="h-5 w-5 text-blue-500 flex-shrink-0" />
                                <span>Cocody Mermoz, Boulevard Hassan II, Abidjan</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <PhoneCall className="h-5 w-5 text-blue-500 flex-shrink-0" />
                                <span>+225 27 22 45 88 99</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Mail className="h-5 w-5 text-blue-500 flex-shrink-0" />
                                <span>contact@clinicapp.ci</span>
                            </div>
                        </div>
                    </div>

                    {/* Plan d'accès interactif mock */}
                    <div className="lg:col-span-2 space-y-4">
                        <h4 className="text-white font-bold text-sm uppercase tracking-wider">Plan d'accès & Localisation</h4>
                        <div className="bg-slate-850 border border-slate-800 rounded-3xl overflow-hidden h-60 w-full relative flex items-center justify-center group shadow-inner">
                            {/* Decorative map elements */}
                            <div className="absolute inset-0 bg-[radial-gradient(#3a4f7c_1px,transparent_1px)] bg-[size:16px_16px] opacity-40"></div>
                            <div className="absolute h-1.5 w-full bg-slate-800 top-1/3"></div>
                            <div className="absolute h-full w-1.5 bg-slate-800 left-1/2"></div>
                            <div className="absolute h-20 w-20 rounded-full border border-blue-500/30 bg-blue-500/10 animate-ping"></div>
                            <div className="relative flex flex-col items-center gap-3 z-10 text-center px-4">
                                <div className="p-3 bg-blue-500 text-white rounded-full shadow-lg shadow-blue-500/20 group-hover:scale-110 transition duration-300">
                                    <MapPin className="h-5 w-5" />
                                </div>
                                <div>
                                    <p className="text-white font-bold text-sm">Centre Médical ClinicApp</p>
                                    <p className="text-slate-450 text-xs mt-0.5">Cliquez pour ouvrir dans Google Maps</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer className="bg-slate-955 text-slate-500 text-center py-8 border-t border-slate-900">
                <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
                    <p>© 2026 Clinic App — Tous droits réservés. Votre santé, notre priorité.</p>
                    <div className="flex gap-4">
                        <a href="#" className="hover:text-slate-350 transition">Mentions légales</a>
                        <span>•</span>
                        <a href="#" className="hover:text-slate-350 transition">Politique de confidentialité</a>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Accueil;