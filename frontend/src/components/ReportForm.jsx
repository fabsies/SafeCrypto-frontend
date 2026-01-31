import { useState } from 'react';
import { Send, CheckCircle, Loader } from 'lucide-react';
import { submitReport } from '../utils/api';

export default function ReportForm({ formData, scamScore }) {
    const [contact, setContact] = useState('');
    const [additionalInfo, setAdditionalInfo] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const reportData = {
                url: formData.url,
                platformName: formData.platformName,
                description: additionalInfo || formData.description,
            };

            await submitReport(reportData);
            setSubmitted(true);
        } catch (err) {
            setError(err.message || 'Failed to submit report');
            console.error('Report submission error:', err);
        } finally {
            setLoading(false);
        }
    };

    if (submitted) {
        return (
            <div className="bg-green-50 border-2 border-green-300 rounded-xl p-6">
                <div className="flex items-start">
                    <CheckCircle className="w-6 h-6 text-green-600 mr-3 flex-shrink-0 mt-1" />
                    <div>
                        <h4 className="font-bold text-green-900 text-lg mb-2">
                            Report Submitted Successfully!
                        </h4>
                        <p className="text-green-800 text-sm mb-3">
                            Thank you for helping protect the community. Your report will be reviewed by our team.
                        </p>
                        <p className="text-green-700 text-xs">
                            We'll investigate this platform and update our database if verified as a scam.
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="border-t border-gray-200 pt-6">
            <h4 className="font-bold text-gray-900 text-lg mb-4">
                Submit Scam Report
            </h4>

            <p className="text-sm text-gray-600 mb-6">
                Help protect others by reporting this potential scam. Your information will be kept confidential.
            </p>

            {error && (
                <div className="mb-4 bg-red-50 border-l-4 border-red-500 p-3 rounded">
                    <p className="text-red-700 text-sm">{error}</p>
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label htmlFor="contact" className="block text-sm font-medium text-gray-700 mb-1">
                        Email (Optional)
                    </label>
                    <input
                        type="email"
                        id="contact"
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="your.email@example.com"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                        Provide your email if you'd like updates on this report
                    </p>
                </div>

                <div>
                    <label htmlFor="additionalInfo" className="block text-sm font-medium text-gray-700 mb-1">
                        Scam Information
                    </label>
                    <textarea
                        id="additionalInfo"
                        value={additionalInfo}
                        onChange={(e) => setAdditionalInfo(e.target.value)}
                        rows={3}
                        placeholder="Details about a crypto scam you experienced"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm resize-none"
                    />
                </div>

                <div className="bg-gray-50 p-3 rounded-lg text-xs text-gray-600">
                    <p className="font-semibold mb-1">Report will include:</p>
                    <ul className="space-y-1 ml-4">
                        <li>• Platform: {formData.platformName || 'Not provided'}</li>
                        <li>• URL: {formData.url || 'Not provided'}</li>
                        <li>• Risk Score: {scamScore}/100</li>
                    </ul>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-red-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center"
                >
                    {loading ? (
                        <>
                            <Loader className="w-5 h-5 mr-2 animate-spin" />
                            Submitting...
                        </>
                    ) : (
                        <>
                            <Send className="w-5 h-5 mr-2" />
                            Submit Report
                        </>
                    )}
                </button>
            </form>
        </div>
    );
}