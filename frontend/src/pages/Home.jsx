import { ShieldCheck, Search, AlertTriangle } from 'lucide-react';
import ScamChecker from '../components/ScamChecker';
import RecentReports from '../components/RecentReports';

export default function Home() {
    return (
        <div className="bg-slate-50 min-h-screen pb-12">
            {/* Hero Section */}
            <section className="pt-16 pb-12 px-4 text-center">
                <h1 className="text-4xl md:text-5xl font-semibold text-slate-900 mb-4 tracking-tight">
                    Verify before you invest.
                </h1>
                <p className="text-lg md:text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
                    Instant, AI-powered risk analysis for crypto platforms.
                    Protect your portfolio from scams.
                </p>

                {/* The Scanner */}
                <div className="max-w-4xl mx-auto -mt-4 relative z-10">
                    <ScamChecker />
                </div>
            </section>

            {/* Trust Signals */}
            <section className="max-w-7xl mx-auto px-4 py-12">
                <div className="grid md:grid-cols-3 gap-6">
                    <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col items-center text-center shadow-sm">
                        <div className="bg-teal-50 p-3 rounded-full mb-4">
                            <Search className="w-6 h-6 text-teal-600" />
                        </div>
                        <h3 className="font-semibold text-slate-900 mb-2">Real-time Analysis</h3>
                        <p className="text-slate-600 text-sm">
                            Advanced algorithms scan for known scam patterns and red flags instantly.
                        </p>
                    </div>

                    <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col items-center text-center shadow-sm">
                        <div className="bg-teal-50 p-3 rounded-full mb-4">
                            <ShieldCheck className="w-6 h-6 text-teal-600" />
                        </div>
                        <h3 className="font-semibold text-slate-900 mb-2">Community Verified</h3>
                        <p className="text-slate-600 text-sm">
                            Crowdsourced reports and verified database checks keep you safe.
                        </p>
                    </div>

                    <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col items-center text-center shadow-sm">
                        <div className="bg-teal-50 p-3 rounded-full mb-4">
                            <AlertTriangle className="w-6 h-6 text-teal-600" />
                        </div>
                        <h3 className="font-semibold text-slate-900 mb-2">Explainable Risk</h3>
                        <p className="text-slate-600 text-sm">
                            Clear, easy-to-understand risk scores with detailed breakdowns.
                        </p>
                    </div>
                </div>
            </section>

            {/* Recent Activity */}
            <section className="max-w-4xl mx-auto px-4 py-8">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-semibold text-slate-900">Recent Activity</h2>
                </div>
                <RecentReports />
            </section>
        </div>
    );
}
