import { useState } from 'react';
import { Search, AlertTriangle, Loader } from 'lucide-react';
import { analyzeScam } from '../utils/api';
import ResultCard from './ResultCard';

export default function ScamChecker() {
    const [formData, setFormData] = useState({
        url: '',
        platformName: '',
        description: ''
    });
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleAnalyze = async (e) => {
        e.preventDefault();

        // Validation
        if (!formData.url && !formData.platformName && !formData.description) {
            setError('Please provide at least one field to analyze');
            return;
        }

        setLoading(true);
        setError(null);
        setResult(null);

        try {
            const analysisResult = await analyzeScam(formData);
            setResult(analysisResult);
        } catch (err) {
            setError(err.message || 'Analysis failed. Please try again.');
            console.error('Analysis error:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleClear = () => {
        setFormData({ url: '', platformName: '', description: '' });
        setResult(null);
        setError(null);
    };

    return (
        <div className="max-w-3xl mx-auto px-4 py-8">
            <div className="bg-white rounded-2xl shadow-xl p-8">
                {/* Header */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-50 rounded-full mb-4">
                        <Search className="w-8 h-8 text-teal-600" />
                    </div>
                    <h2 className="text-3xl font-bold text-slate-900 mb-2">
                        Scam Detection Scanner
                    </h2>
                    <p className="text-slate-600">
                        Enter investment details to check for red flags and scam indicators
                    </p>
                </div>

                {/* Error Alert */}
                {error && (
                    <div className="mb-6 bg-red-50 border border-red-200 p-4 rounded-lg">
                        <div className="flex items-start">
                            <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5 mr-3 flex-shrink-0" />
                            <p className="text-red-700 text-sm font-medium">{error}</p>
                        </div>
                    </div>
                )}

                {/* Form */}
                <form onSubmit={handleAnalyze} className="space-y-5">
                    {/* URL Input */}
                    <div>
                        <label htmlFor="url" className="block text-sm font-semibold text-slate-900 mb-2">
                            Platform URL
                        </label>
                        <input
                            type="text"
                            id="url"
                            name="url"
                            value={formData.url}
                            onChange={handleInputChange}
                            placeholder="e.g., https://crypto-investment-platform.com"
                            className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition placeholder-slate-400"
                        />
                        <p className="mt-1 text-xs text-gray-500">
                            The website URL of the investment platform
                        </p>
                    </div>

                    {/* Platform Name Input */}
                    <div>
                        <label htmlFor="platformName" className="block text-sm font-semibold text-slate-900 mb-2">
                            Platform Name
                        </label>
                        <input
                            type="text"
                            id="platformName"
                            name="platformName"
                            value={formData.platformName}
                            onChange={handleInputChange}
                            placeholder="e.g., CryptoMax Pro"
                            className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition placeholder-slate-400"
                        />
                        <p className="mt-1 text-xs text-gray-500">
                            The name of the investment platform or company
                        </p>
                    </div>

                    {/* Description Textarea */}
                    <div>
                        <label htmlFor="description" className="block text-sm font-semibold text-slate-900 mb-2">
                            Description or Message
                        </label>
                        <textarea
                            id="description"
                            name="description"
                            value={formData.description}
                            onChange={handleInputChange}
                            rows={5}
                            placeholder="Paste the investment pitch, message, or description here..."
                            className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition resize-none placeholder-slate-400"
                        />
                        <p className="mt-1 text-xs text-gray-500">
                            Any promotional messages, investment pitches, or platform descriptions
                        </p>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3 pt-2">
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex-1 bg-teal-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center"
                        >
                            {loading ? (
                                <>
                                    <Loader className="w-5 h-5 mr-2 animate-spin" />
                                    Analyzing...
                                </>
                            ) : (
                                <>
                                    <Search className="w-5 h-5 mr-2" />
                                    Analyze Now
                                </>
                            )}
                        </button>

                        {(formData.url || formData.platformName || formData.description) && (
                            <button
                                type="button"
                                onClick={handleClear}
                                className="px-6 py-3 border border-slate-300 rounded-lg font-semibold text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 transition-colors duration-200"
                            >
                                Clear
                            </button>
                        )}
                    </div>
                </form>

                {/* Quick Tips */}
                <div className="mt-8 pt-6 border-t border-slate-200">
                    <p className="text-sm font-medium text-slate-700 mb-3">💡 Quick Tips:</p>
                    <ul className="space-y-2 text-sm text-slate-600">
                        <li className="flex items-start">
                            <span className="text-teal-600 mr-2">•</span>
                            <span>Provide as much information as possible for better analysis</span>
                        </li>
                        <li className="flex items-start">
                            <span className="text-teal-600 mr-2">•</span>
                            <span>Include the complete URL, not just the domain name</span>
                        </li>
                        <li className="flex items-start">
                            <span className="text-teal-600 mr-2">•</span>
                            <span>Copy and paste full messages or descriptions for text analysis</span>
                        </li>
                    </ul>
                </div>
            </div>

            {/* Results */}
            {result && <ResultCard result={result} formData={formData} />}
        </div>
    );
}