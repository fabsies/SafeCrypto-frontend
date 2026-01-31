import { useState } from 'react';
import { Shield, Menu, X, AlertTriangle } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    const isActive = (path) => {
        return location.pathname === path ? 'text-teal-600 font-semibold' : 'text-slate-600 hover:text-slate-900';
    };

    return (
        <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    {/* Brand */}
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center">
                            <Shield className="w-8 h-8 text-teal-600 mr-2" />
                            <span className="font-semibold text-lg text-slate-900">SafeCrypto</span>
                        </Link>
                    </div>

                    {/* Desktop Links */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link to="/" className={isActive('/')}>Analyzer</Link>
                        <Link to="/knowledge" className={isActive('/knowledge')}>Knowledge</Link>
                        <Link to="/reports" className={isActive('/reports')}>Community</Link>

                        <Link
                            to="/report"
                            className="bg-teal-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-teal-700 transition-colors flex items-center"
                        >
                            <AlertTriangle className="w-4 h-4 mr-2" />
                            Report Scam
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="flex items-center md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-slate-500 hover:text-slate-700 focus:outline-none"
                        >
                            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-white border-t border-slate-100">
                    <div className="px-4 pt-2 pb-4 space-y-1">
                        <Link
                            to="/"
                            onClick={() => setIsOpen(false)}
                            className={`block px-3 py-2 rounded-md text-base ${location.pathname === '/' ? 'bg-slate-50 text-teal-600' : 'text-slate-600'}`}
                        >
                            Analyzer
                        </Link>
                        <Link
                            to="/knowledge"
                            onClick={() => setIsOpen(false)}
                            className={`block px-3 py-2 rounded-md text-base ${location.pathname === '/knowledge' ? 'bg-slate-50 text-teal-600' : 'text-slate-600'}`}
                        >
                            Knowledge
                        </Link>
                        <Link
                            to="/reports"
                            onClick={() => setIsOpen(false)}
                            className={`block px-3 py-2 rounded-md text-base ${location.pathname === '/reports' ? 'bg-slate-50 text-teal-600' : 'text-slate-600'}`}
                        >
                            Community
                        </Link>
                        <Link
                            to="/report"
                            onClick={() => setIsOpen(false)}
                            className="block px-3 py-2 mt-4 rounded-md text-base font-medium bg-teal-50 text-teal-700"
                        >
                            Report a Scam
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
}
