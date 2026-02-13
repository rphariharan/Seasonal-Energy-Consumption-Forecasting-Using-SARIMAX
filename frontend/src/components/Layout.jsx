import { Link, useLocation, Outlet } from 'react-router-dom';
import {
    FiHome,
    FiBarChart2,
    FiBookOpen,
    FiDatabase,
    FiZap,
    FiMapPin
} from 'react-icons/fi';
import Scene3D from './Scene3D';
import { motion, AnimatePresence } from 'framer-motion';

const Layout = ({ context, setRegion }) => {
    const location = useLocation();
    const { region } = context;

    const navItems = [
        { path: '/', label: 'Overview', icon: FiHome },
        { path: '/analytics', label: 'Analytics', icon: FiBarChart2 },
        { path: '/model', label: 'Insights', icon: FiBookOpen },
        { path: '/data', label: 'Data', icon: FiDatabase },
    ];

    const regions = [
        { id: 'urban', name: 'Urban Metropolis' },
        { id: 'industrial', name: 'Industrial Hub' },
        { id: 'rural', name: 'Rural District' }
    ];

    return (
        <div className="min-h-screen flex flex-col font-sans text-slate-900 selection:bg-accent-200 selection:text-accent-900">
            <Scene3D />

            <nav className="glass-card m-3 md:m-4 mb-0 rounded-2xl px-4 md:px-6 py-3 md:py-4 flex flex-col md:flex-row justify-between items-center sticky top-3 md:top-4 z-50 shadow-xl border-t border-white/20">
                {/* Logo */}
                <div className="flex items-center gap-3 mb-3 md:mb-0 w-full md:w-auto justify-between md:justify-start">
                    <div className="flex items-center gap-3">
                        <div className="bg-gradient-to-br from-blue-500 via-blue-600 to-purple-600 p-2.5 rounded-xl shadow-lg hover-scale">
                            <FiZap className="w-5 h-5 md:w-6 md:h-6 text-white" />
                        </div>
                        <span className="text-xl md:text-2xl font-bold">
                            <span className="bg-gradient-to-r from-slate-800 via-blue-700 to-purple-700 bg-clip-text text-transparent">
                                Energy
                            </span>
                            <span className="text-blue-500 font-light">Vision</span>
                            <span className="text-slate-600 text-sm ml-1">AI</span>
                        </span>
                    </div>
                </div>

                {/* Navigation & Controls */}
                <div className="flex flex-col md:flex-row items-center gap-3 md:gap-6 w-full md:w-auto">
                    {/* Region Selector */}
                    <div className="relative group w-full md:w-auto">
                        <div className="flex items-center gap-2 bg-slate-100/80 backdrop-blur-sm px-4 py-2 rounded-full border border-slate-200 cursor-pointer hover:bg-slate-200/80 transition-all w-full md:w-auto justify-center">
                            <FiMapPin className="w-4 h-4 text-emerald-500" />
                            <span className="text-sm font-semibold capitalize text-slate-700">
                                {region} Region
                            </span>
                        </div>
                        {/* Dropdown */}
                        <div className="absolute top-full right-0 mt-2 w-full md:w-52 bg-white/95 backdrop-blur-xl border border-slate-200 rounded-xl overflow-hidden shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all transform origin-top-right scale-95 group-hover:scale-100 z-50">
                            {regions.map((r) => (
                                <button
                                    key={r.id}
                                    onClick={() => setRegion(r.id)}
                                    className={clsx(
                                        'w-full text-left px-4 py-3 text-sm font-medium hover:bg-slate-50 transition-colors flex items-center justify-between',
                                        region === r.id ? 'text-blue-600 bg-blue-50' : 'text-slate-700'
                                    )}
                                >
                                    {r.name}
                                    {region === r.id && (
                                        <div className="w-2 h-2 rounded-full bg-blue-600"></div>
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="hidden md:block h-6 w-px bg-slate-300"></div>

                    {/* Navigation Pills */}
                    <div className="flex gap-1 bg-slate-100/60 backdrop-blur-md p-1 rounded-xl border border-slate-200 w-full md:w-auto overflow-x-auto">
                        {navItems.map((item) => {
                            const Icon = item.icon;
                            const isActive = location.pathname === item.path;
                            return (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    className={clsx(
                                        'relative flex items-center gap-2 px-3 md:px-4 py-2 rounded-lg transition-all duration-300 whitespace-nowrap',
                                        isActive
                                            ? 'text-white shadow-lg'
                                            : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                                    )}
                                >
                                    {isActive && (
                                        <motion.div
                                            layoutId="nav-pill"
                                            className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg -z-10"
                                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                        />
                                    )}
                                    <Icon className="w-4 h-4" />
                                    <span className="hidden sm:inline font-semibold text-sm">
                                        {item.label}
                                    </span>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </nav>

            <main className="flex-1 container mx-auto p-3 md:p-4 lg:p-8 relative z-0 max-w-7xl">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={location.pathname}
                        initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                    >
                        <Outlet context={context} />
                    </motion.div>
                </AnimatePresence>
            </main>

            <footer className="p-4 md:p-6 text-center text-xs text-slate-500 font-mono tracking-widest uppercase border-t border-slate-200/50">
                <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4">
                    <span className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                        Systems Online
                    </span>
                    <span className="hidden md:inline">•</span>
                    <span>v2.0.1</span>
                    <span className="hidden md:inline">•</span>
                    <span>SARIMAX Core Active</span>
                </div>
            </footer>
        </div>
    );
};

// Import clsx for className management
import clsx from 'clsx';

export default Layout;
