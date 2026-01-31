import ReportForm from '../components/ReportForm';

export default function ReportScam() {
    return (
        <div className="max-w-2xl mx-auto px-4 py-12">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
                <h1 className="text-3xl font-bold text-slate-900 mb-2">Report a Scam</h1>
                <p className="text-slate-600 mb-8">
                    Help make the crypto space safer by reporting suspicious platforms.
                </p>

                {/* 
                    ReportForm expects formData and scamScore normally, 
                    but here we are using it as a standalone reporting tool.
                    We'll pass empty/default props.
                */}
                <ReportForm
                    formData={{ url: '', platformName: '', description: '' }}
                    scamScore={null}
                />
            </div>
        </div>
    );
}
