import RecentReports from '../components/RecentReports';

export default function RecentReportsPage() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            <h1 className="text-3xl font-bold text-slate-900 mb-8">Community Security Reports</h1>
            <RecentReports />
        </div>
    );
}
