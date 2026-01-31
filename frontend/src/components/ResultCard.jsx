import { useState } from 'react';
import { AlertTriangle, CheckCircle, AlertCircle, Info, Flag } from 'lucide-react';
import { RISK_COLORS } from '../config/constants';
import ReportForm from './ReportForm';

export default function ResultCard({ result, formData }) {
    const [showReport, setShowReport] = useState(false);

    if (!result) return null;

    const riskColor = RISK_COLORS[result.risk.color] || RISK_COLORS.green;

    const getRiskIcon = () => {
        switch (result.risk.level) {
            case 'CRITICAL':
                return <AlertTriangle className="w-8 h-8 text-red-600" />;
            case 'HIGH':
                return <AlertCircle className="w-8 h-8 text-amber-600" />;
            case 'MEDIUM':
                return <Info className="w-8 h-8 text-amber-600" />;
            default:
                return <CheckCircle className="w-8 h-8 text-green-600" />;
        }
    };

    return (
        <div className="mt-8 space-y-6">
            {/* Main Risk Card */}
            <div className={`rounded-xl border ${riskColor.border} border-l-4 ${riskColor.bg} p-6 shadow-sm`}>
                <div className="flex items-start justify-between mb-6">
                    <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0">
                            {getRiskIcon()}
                        </div>
                        <div>
                            <h3 className={`text-2xl font-bold ${riskColor.text} mb-2`}>
                                {result.risk.level} RISK
                            </h3>
                            <p className={`text-lg ${riskColor.text} font-medium`}>
                                {result.risk.message}
                            </p>
                        </div>
                    </div>

                    <div className="text-right">
                        <div className={`text-4xl font-bold ${riskColor.text}`}>
                            {result.score}
                        </div>
                        <div className={`text-sm ${riskColor.text} opacity-75 mt-1`}>
                            Risk Score
                        </div>
                    </div>
                </div>

                {/* Recommendation */}
                <div className={`mt-4 p-4 rounded-lg bg-white bg-opacity-50`}>
                    <p className={`text-sm font-semibold ${riskColor.text}`}>
                        📋 Recommendation: {result.risk.recommendation}
                    </p>
                </div>

                {/* Known Scam Alert */}
                {result.analysis.knownScam && (
                    <div className="mt-4 bg-red-50 border border-red-200 text-red-900 p-4 rounded-lg">
                        <div className="flex items-center">
                            <AlertTriangle className="w-6 h-6 mr-3 text-red-600 flex-shrink-0" />
                            <div>
                                <p className="font-semibold text-lg">Known Scam Detected</p>
                                <p className="text-sm mt-1 text-red-700">
                                    This platform is in our verified scams database.
                                </p>
                                {result.analysis.knownScam.details && (
                                    <div className="mt-2 text-sm space-y-1 text-red-800">
                                        <p><strong>Type:</strong> {result.analysis.knownScam.details.scamType}</p>
                                        <p><strong>Reports:</strong> {result.analysis.knownScam.details.reportedCount}</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Analysis Details */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
                <h4 className="text-xl font-bold text-gray-900 mb-6">
                    📊 Detailed Analysis
                </h4>

                {/* Text Analysis Red Flags */}
                {result.analysis.text?.flagsDetected?.length > 0 && (
                    <div className="mb-6">
                        <h5 className="font-semibold text-gray-900 mb-3 flex items-center">
                            <Flag className="w-5 h-5 mr-2 text-red-600" />
                            Red Flags Detected in Text
                        </h5>
                        <div className="space-y-3">
                            {result.analysis.text.flagsDetected.map((flag, index) => (
                                <div key={index} className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
                                    <div className="flex items-start justify-between">
                                        <div className="flex-1">
                                            <p className="font-semibold text-red-900 capitalize">
                                                {flag.category}
                                            </p>
                                            <p className="text-sm text-red-700 mt-1">
                                                Found: <span className="italic">"{flag.found.join('", "')}"</span>
                                            </p>
                                        </div>
                                        <span className={`px-3 py-1 rounded text-xs font-bold text-white ml-4 ${flag.severity === 'CRITICAL' ? 'bg-red-600' :
                                            flag.severity === 'HIGH' ? 'bg-amber-600' :
                                                'bg-amber-600'
                                            }`}>
                                            {flag.severity} (+{flag.points})
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* URL Analysis */}
                {result.analysis.url?.issues?.length > 0 && (
                    <div className="mb-6">
                        <h5 className="font-semibold text-gray-900 mb-3 flex items-center">
                            <AlertCircle className="w-5 h-5 mr-2 text-amber-600" />
                            URL Security Issues
                        </h5>
                        <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded">
                            <ul className="space-y-2">
                                {result.analysis.url.issues.map((issue, index) => (
                                    <li key={index} className="text-sm text-amber-900 flex items-start">
                                        <span className="text-amber-600 mr-2 mt-1">▸</span>
                                        <span>{issue}</span>
                                    </li>
                                ))}
                            </ul>
                            {result.analysis.url.domain && (
                                <p className="text-xs text-amber-700 mt-3">
                                    <strong>Domain analyzed:</strong> {result.analysis.url.domain}
                                </p>
                            )}
                        </div>
                    </div>
                )}

                {/* No Issues Found */}
                {(!result.analysis.text?.flagsDetected?.length && !result.analysis.url?.issues?.length && !result.analysis.knownScam) && (
                    <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded">
                        <div className="flex items-center">
                            <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                            <p className="text-green-900 font-medium">
                                No obvious red flags detected, but always verify independently
                            </p>
                        </div>
                    </div>
                )}

                {/* Analysis Summary */}
                {result.analysis.text?.analysisDetails && (
                    <div className="mt-6 pt-6 border-t border-gray-200">
                        <h5 className="font-semibold text-gray-900 mb-3">Summary</h5>
                        <div className="grid grid-cols-3 gap-4 text-center">
                            <div className="bg-gray-50 p-3 rounded">
                                <div className="text-2xl font-bold text-gray-900">
                                    {result.analysis.text.analysisDetails.totalFlags}
                                </div>
                                <div className="text-xs text-gray-600 mt-1">Total Flags</div>
                            </div>
                            <div className="bg-red-50 p-3 rounded">
                                <div className="text-2xl font-bold text-red-600">
                                    {result.analysis.text.analysisDetails.criticalFlags || 0}
                                </div>
                                <div className="text-xs text-gray-600 mt-1">Critical</div>
                            </div>
                            <div className="bg-amber-50 p-3 rounded">
                                <div className="text-2xl font-bold text-amber-600">
                                    {result.analysis.text.analysisDetails.highFlags || 0}
                                </div>
                                <div className="text-xs text-gray-600 mt-1">High Risk</div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Report Button */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
                <button
                    onClick={() => setShowReport(!showReport)}
                    className="w-full bg-red-600 text-white py-4 px-6 rounded-lg font-semibold hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors duration-200 flex items-center justify-center"
                >
                    <Flag className="w-5 h-5 mr-2" />
                    {showReport ? 'Cancel Report' : '🚨 Report This as a Scam'}
                </button>

                {showReport && (
                    <div className="mt-6">
                        <ReportForm formData={formData} scamScore={result.score} />
                    </div>
                )}
            </div>
        </div>
    );
}