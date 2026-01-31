import { useState, useEffect } from 'react';
import { Clock, AlertTriangle } from 'lucide-react';
import { getRecentReports } from '../utils/api';

export default function RecentReports() {
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadReports();
    }, []);

    const loadReports = async () => {
        try {
            const data = await getRecentReports(5);
            setReports(data.reports || []);
        } catch (err) {
            console.error('Failed to load reports:', err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <h3 className="text-lg font-bold text-slate-900 mb-4">Recent Reports</h3>
                <p className="text-slate-500 text-sm">Loading...</p>
            </div>
        );
    }

    if (reports.length === 0) {
        return null;
    }

    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-center mb-4">
                <Clock className="w-5 h-5 text-teal-600 mr-2" />
                <h3 className="text-lg font-bold text-slate-900">Recent Community Reports</h3>
            </div>

            <div className="space-y-3">
                {reports.map((report, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100 hover:bg-slate-100 transition-colors">
                        <div className="flex items-center flex-1">
                            <AlertTriangle className="w-4 h-4 text-red-600 mr-3 flex-shrink-0" />
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-semibold text-slate-900 truncate">
                                    {report.platform_name || 'Unknown Platform'}
                                </p>
                                <p className="text-xs text-slate-500">
                                    {report.reported_date}
                                </p>
                            </div>
                        </div>
                        <div className="ml-4">
                            <span className={`px-2.5 py-0.5 rounded-md text-xs font-bold border ${report.scam_score >= 70 ? 'bg-red-50 text-red-700 border-red-200' :
                                report.scam_score >= 40 ? 'bg-amber-50 text-amber-700 border-amber-200' :
                                    'bg-green-50 text-green-700 border-green-200'
                                }`}>
                                {report.scam_score}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}