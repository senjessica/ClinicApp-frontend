import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import { LogOut, User, Calendar, LayoutDashboard, HeartPulse, ShieldAlert, FolderHeart, CalendarCheck } from 'lucide-react';

const Navbar = () => {
    const { user, role, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = async () => {
        try {
            await api.post(`/${role}/logout`);
        } catch (e) {}
        logout();
        navigate('/login');
    };

    const isActive = (path) => location.pathname === path;

    const linkClass = (path) => `
        flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200
        ${isActive(path) 
            ? 'bg-blue-50 text-blue-600 shadow-sm border border-blue-100/50' 
            : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50'
        }
    `;

    return (
        <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200/60 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex justify-between items-center">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2 text-xl font-bold tracking-tight text-slate-800 hover:opacity-90 transition">
                    <div className="bg-gradient-to-tr from-blue-600 to-indigo-500 p-2 rounded-xl text-white shadow-md shadow-blue-500/20">
                        <HeartPulse className="h-5 w-5 animate-pulse" />
                    </div>
                    <span className="bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent font-extrabold">
                        ClinicApp
                    </span>
                </Link>

                {/* Menu */}
                <div className="flex items-center gap-3">
                    {!user ? (
                        <>
                            <Link to="/login"
                                className="text-slate-600 hover:text-slate-900 font-semibold text-sm px-4 py-2 rounded-xl hover:bg-slate-50 transition-all duration-200">
                                Connexion
                            </Link>
                            <Link to="/register"
                                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold text-sm px-5 py-2.5 rounded-xl shadow-md shadow-blue-500/10 hover:shadow-blue-500/20 active:scale-[0.98] transition-all duration-200">
                                S'inscrire
                            </Link>
                        </>
                    ) : (
                        <>
                            {role === 'patient' && (
                                <>
                                    <Link to="/patient/dashboard" className={linkClass('/patient/dashboard')}>
                                        <LayoutDashboard className="h-4 w-4" />
                                        <span>Mon espace</span>
                                    </Link>
                                    <Link to="/patient/rendez-vous" className={linkClass('/patient/rendez-vous')}>
                                        <Calendar className="h-4 w-4" />
                                        <span>Prendre RDV</span>
                                    </Link>
                                    <Link to="/patient/mes-rdv" className={linkClass('/patient/mes-rdv')}>
                                        <CalendarCheck className="h-4 w-4" />
                                        <span>Mes RDV</span>
                                    </Link>
                                    <Link to="/patient/profil" className={linkClass('/patient/profil')}>
                                        <User className="h-4 w-4" />
                                        <span>Mon profil</span>
                                    </Link>
                                </>
                            )}
                            {role === 'medecin' && (
                                <Link to="/medecin/dashboard" className={linkClass('/medecin/dashboard')}>
                                    <LayoutDashboard className="h-4 w-4" />
                                    <span>Mon espace</span>
                                </Link>
                            )}
                            {role === 'admin' && (
                                <Link to="/admin/dashboard" className={linkClass('/admin/dashboard')}>
                                    <ShieldAlert className="h-4 w-4" />
                                    <span>Administration</span>
                                </Link>
                            )}
                            {role === 'secretaire' && (
                                <Link to="/secretaire/dashboard" className={linkClass('/secretaire/dashboard')}>
                                    <FolderHeart className="h-4 w-4" />
                                    <span>Mon espace</span>
                                </Link>
                            )}

                            {/* User details badge */}
                            <div className="hidden sm:flex items-center gap-2 bg-slate-50 border border-slate-200/60 px-3.5 py-1.5 rounded-xl text-slate-700 text-sm font-semibold">
                                <div className="h-6 w-6 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-500 text-white flex items-center justify-center text-xs uppercase shadow-sm">
                                    {user?.prenom?.[0] || ''}{user?.nom?.[0] || ''}
                                </div>
                                <span>
                                    {user.prenom} {user.nom}
                                </span>
                            </div>

                            <button
                                onClick={handleLogout}
                                className="flex items-center gap-1.5 bg-red-50 text-red-600 hover:bg-red-100 border border-red-100 hover:border-red-200 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200">
                                <LogOut className="h-4 w-4" />
                                <span className="hidden sm:inline">Déconnexion</span>
                            </button>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;