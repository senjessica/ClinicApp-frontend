import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import Navbar from '../../components/layout/Navbar';
import { Mail, Lock, LogIn, AlertCircle, Wifi, WifiOff } from 'lucide-react';

const Login = () => {
    const [role, setRole] = useState('patient');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [backendStatus, setBackendStatus] = useState('checking'); // 'online', 'offline', 'checking'

    const { login } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        const checkConnection = async () => {
            try {
                const controller = new AbortController();
                const timeoutId = setTimeout(() => controller.abort(), 1500);
                await fetch('http://127.0.0.1:8080/api/specialites', {
                    signal: controller.signal,
                    headers: { 'Accept': 'application/json' }
                });
                clearTimeout(timeoutId);
                setBackendStatus('online');
                // eslint-disable-next-line no-unused-vars
            } catch (e) {
                setBackendStatus('offline');
            }
        };
        checkConnection();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const res = await api.post(`/${role}/login`, {
                email,
                password
            });

            console.log('Réponse:', res.data);

            const userData =
                res.data.patient ||
                res.data.medecin ||
                res.data.admin ||
                res.data.Admin ||
                res.data.secretaire ||
                null;

            if (!userData) {
                setError('Utilisateur non trouvé');
                return;
            }

            login(userData, role, res.data.token);

            if (role === 'patient') navigate('/patient/dashboard');
            if (role === 'medecin') navigate('/medecin/dashboard');
            if (role === 'admin') navigate('/admin/dashboard');
            if (role === 'secretaire') navigate('/secretaire/dashboard');

        } catch (err) {
            setError(err.response?.data?.message || 'Erreur de connexion');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <Navbar />
            <div className="flex-grow flex justify-center items-center py-16 px-4">
                <div className="bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 p-8 w-full max-w-md">

                    <div className="text-center mb-6">
                        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
                            Connexion
                        </h2>
                        <p className="text-slate-500 text-sm">
                            Accédez à votre espace sécurisé ClinicApp
                        </p>
                    </div>

                    {/* Indicateur de statut de connexion */}
                    <div className="flex justify-center mb-6">
                        {backendStatus === 'checking' && (
                            <div className="flex items-center gap-1.5 px-3 py-1 bg-slate-50 text-slate-550 border border-slate-250/20 rounded-full text-xs font-bold animate-pulse">
                                <span className="h-1.5 w-1.5 rounded-full bg-slate-400"></span>
                                Vérification de la connexion...
                            </div>
                        )}
                        {backendStatus === 'online' && (
                            <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-full text-xs font-bold shadow-sm shadow-emerald-500/5">
                                <Wifi className="h-3.5 w-3.5 text-emerald-500 animate-pulse" />
                                <span>Serveur en ligne (Mode Réel)</span>
                            </div>
                        )}
                        {backendStatus === 'offline' && (
                            <div className="flex items-center gap-1.5 px-3 py-1 bg-amber-50 text-amber-700 border border-amber-150 rounded-full text-xs font-bold shadow-sm shadow-amber-500/5">
                                <WifiOff className="h-3.5 w-3.5 text-amber-500 animate-pulse" />
                                <span>Serveur hors-ligne (Mode Démo)</span>
                            </div>
                        )}
                    </div>

                    {/* Panel de comptes de démonstration (seulement si hors-ligne) */}
                    {backendStatus === 'offline' && (
                        <div className="mb-6 p-4 bg-gradient-to-br from-amber-50/80 to-orange-50/40 border border-amber-200/60 rounded-2xl text-xs text-amber-900 shadow-sm animate-fade-in">
                            <div className="font-extrabold flex items-center gap-1.5 mb-1.5 text-amber-800">
                                💡 Base de données locale simulée active
                            </div>
                            <p className="text-amber-700 leading-relaxed mb-3">
                                Le serveur est hors-ligne. Utilisez n'importe quel mot de passe ou cliquez sur un compte ci-dessous pour remplir le formulaire :
                            </p>
                            <div className="grid grid-cols-2 gap-1.5">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setRole('patient');
                                        setEmail('mariam.diop@gmail.com');
                                        setPassword('password');
                                    }}
                                    className="bg-white hover:bg-amber-50/50 hover:border-amber-300 border border-slate-200/80 p-2 rounded-xl text-[10px] font-bold text-slate-700 text-left transition duration-200 shadow-sm shrink-0 truncate">
                                    👤 Patient (Mariam)
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setRole('medecin');
                                        setEmail('marc.dubois@clinic.com');
                                        setPassword('password');
                                    }}
                                    className="bg-white hover:bg-amber-50/50 hover:border-amber-300 border border-slate-200/80 p-2 rounded-xl text-[10px] font-bold text-slate-700 text-left transition duration-200 shadow-sm shrink-0 truncate">
                                    🥼 Médecin (Dr. Marc)
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setRole('secretaire');
                                        setEmail('sophie.dubois@clinic.com');
                                        setPassword('password');
                                    }}
                                    className="bg-white hover:bg-amber-50/50 hover:border-amber-300 border border-slate-200/80 p-2 rounded-xl text-[10px] font-bold text-slate-700 text-left transition duration-200 shadow-sm shrink-0 truncate">
                                    💼 Secrétaire (Sophie)
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setRole('admin');
                                        setEmail('admin@clinic.com');
                                        setPassword('password');
                                    }}
                                    className="bg-white hover:bg-amber-50/50 hover:border-amber-300 border border-slate-200/80 p-2 rounded-xl text-[10px] font-bold text-slate-700 text-left transition duration-200 shadow-sm shrink-0 truncate">
                                    🛡️ Admin (Général)
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Sélecteur rôle segmenté */}
                    <div className="flex bg-slate-100 p-1 rounded-2xl mb-8 border border-slate-200/40">
                        {[
                            { key: 'patient', label: 'Patient' },
                            { key: 'medecin', label: 'Médecin' },
                            { key: 'admin', label: 'Admin' },
                            { key: 'secretaire', label: 'Secrétaire' },
                        ].map((r) => (
                            <button
                                key={r.key}
                                type="button"
                                onClick={() => setRole(r.key)}
                                className={`flex-1 py-2 text-xs font-semibold rounded-xl transition-all duration-200
                                    ${role === r.key
                                        ? 'bg-white text-blue-600 shadow-sm'
                                        : 'text-slate-500 hover:text-slate-800'
                                    }`}>
                                {r.label}
                            </button>
                        ))}
                    </div>

                    {/* Erreur */}
                    {error && (
                        <div className="flex items-center gap-2 bg-red-50 text-red-600 border border-red-100 px-4 py-3 rounded-2xl mb-6 text-sm">
                            <AlertCircle className="h-4.5 w-4.5 shrink-0" />
                            <span>{error}</span>
                        </div>
                    )}

                    {/* Formulaire */}
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                                Email
                            </label>
                            <div className="relative">
                                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                                    <Mail className="h-4.5 w-4.5" />
                                </span>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    placeholder="exemple@email.com"
                                    className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                                Mot de passe
                            </label>
                            <div className="relative">
                                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                                    <Lock className="h-4.5 w-4.5" />
                                </span>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    placeholder="••••••••"
                                    className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400"
                                />
                            </div>
                        </div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white py-3.5 rounded-2xl font-bold transition-all duration-300 shadow-md shadow-blue-500/10 hover:shadow-blue-500/20 active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-2">
                            <LogIn className="h-4.5 w-4.5" />
                            <span>{loading ? 'Connexion en cours...' : 'Se connecter'}</span>
                        </button>
                    </form>

                    <p className="text-center text-slate-500 text-sm mt-8">
                        Pas encore de compte ?{' '}
                        <Link to="/register"
                            className="text-blue-600 font-bold hover:underline">
                            S'inscrire
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;