import { useState } from 'react';
import { BookOpen, Shield, AlertTriangle, CheckCircle, XCircle, Search } from 'lucide-react';

export default function KnowledgeHub() {
    const [activeTab, setActiveTab] = useState('patterns');

    // MOCK DATA (Placeholder Content)
    const knowledge = {
        scamPatterns: [
            {
                title: "Rug Pulls",
                description: "Developers abandon a project and take their investors' money.",
                howItWorks: "Creators pump the token's value, then withdraw all liquidity from the decentralized exchange, making the token worthless.",
                examples: ["Squid Game Token", "AnubisDAO"],
                redFlags: ["Anonymous developers", "Unlocked liquidity", "No audit"]
            },
            {
                title: "Pig Butchering",
                description: "A long-term investment fraud where victims are groomed over time.",
                howItWorks: "Scammers build trust via dating apps or social media, convince victims to invest in a fake platform, show fake profits, then vanish with the funds.",
                examples: ["Romance Scams", "Fake Brokerages"],
                redFlags: ["Stranger contacts you", "Guaranteed high returns", "Can't withdraw funds"]
            },
            {
                title: "Phishing Airdrops",
                description: "Malicious links sent to wallets promising free tokens.",
                howItWorks: "You receive a random token. Trying to swap or claim it leads you to a site that asks for wallet permissions, then drains your assets.",
                examples: ["Fake Uniswap Airdrop", "Malicious NFT drops"],
                redFlags: ["Unexpected free tokens", "Site asks for unlimited spending approval"]
            }
        ],
        realLifeExamples: [
            {
                title: "Optcoin (2025)",
                type: "High-Yield Investment Fraud",
                loss: "Widespread Global Losses",
                story: "An unregulated platform promising guaranteed returns via 'AI-driven signals'. Collapsed in late 2025, freezing thousands of user accounts and demanding 'tax fees' to unlock funds—a classic advance-fee tactic."
            },
            {
                title: "BitConnect (2018)",
                type: "Ponzi Scheme",
                loss: "~$2.4 Billion",
                story: "Promised 1% daily returns through a 'trading bot'. It was a classic Ponzi scheme that collapsed when regulators issued cease and desist orders."
            },
            {
                title: "FTX Collapse (2022)",
                type: "Centralized Exchange Fraud",
                loss: "~$8 Billion",
                story: "Misused customer funds to cover losses at its sister trading firm, Alameda Research. Lack of transparency and corporate controls led to a massive liquidity crisis."
            },
            {
                title: "OneCoin (2017)",
                type: "Multi-Level Marketing (MLM)",
                loss: "~$4 Billion",
                story: "Sold educational packages and tokens for a blockchain that didn't even exist. Relied entirely on recruitment fees."
            }
        ],
        legitimateVsScam: {
            legitimate: [
                "Transparent Team (LinkedIn profiles, track record)",
                "Audited Smart Contracts (CertiK, Hacken)",
                "Realistic Roadmap & Whitepaper",
                "Community Engagement (Healthy discord, not just bots)",
                "Working Product / mvp"
            ],
            scam: [
                "Anonymous or Fake Team Members",
                "Guaranteed, Unrealistic Returns (e.g., 5% daily)",
                "Pressure to Buy NOW (FOMO tactics)",
                "Copy-pasted Whitepaper or Website",
                "Requests for Private Keys or Seed Phrases"
            ]
        },
        redFlagChecklist: [
            {
                category: "Project Essentials",
                checks: [
                    "Is the team anonymous or impossible to verify?",
                    "Does the whitepaper look like a generic template?",
                    "Is there a lack of a clear use case for the token?"
                ]
            },
            {
                category: "Financial Promises",
                checks: [
                    "Are they promising 'guaranteed' high returns?",
                    "Do they encourage you to recruit others (referral heavy)?",
                    "Is the only way to profit by getting new people in?"
                ]
            },
            {
                category: "Technical Security",
                checks: [
                    "Is the project unaudited by a reputable firm?",
                    "Are valid liquidity locks missing?",
                    "does the website look broken or hastily made?"
                ]
            }
        ]
    };

    const tabs = [
        { id: 'patterns', label: 'Scam Patterns', icon: AlertTriangle },
        { id: 'examples', label: 'Real Life Examples', icon: Search },
        { id: 'comparison', label: 'Legit vs Scam', icon: Shield },
        { id: 'checklist', label: 'Red Flag Checklist', icon: BookOpen }
    ];

    return (
        <div className="max-w-6xl mx-auto px-4 py-8">
            {/* Header */}
            <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-50 rounded-full mb-4">
                    <BookOpen className="w-8 h-8 text-teal-600" />
                </div>
                <h2 className="text-4xl font-bold text-slate-900 mb-2">
                    Knowledge Hub
                </h2>
                <p className="text-slate-600 text-lg">
                    Learn to identify and avoid crypto scams.
                </p>
            </div>

            {/* Tabs */}
            <div className="flex flex-wrap justify-center mb-8 border-b border-slate-200">
                {tabs.map((tab) => {
                    const Icon = tab.icon;
                    return (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center px-6 py-3 font-semibold transition-colors duration-200 border-b-2 mb-[-2px] ${activeTab === tab.id
                                ? 'border-teal-600 text-teal-600'
                                : 'border-transparent text-slate-600 hover:text-slate-900'
                                }`}
                        >
                            <Icon className="w-5 h-5 mr-2" />
                            {tab.label}
                        </button>
                    );
                })}
            </div>

            {/* Content */}
            <div className="space-y-6">

                {/* Scam Patterns Tab */}
                {activeTab === 'patterns' && (
                    <div className="grid gap-6">
                        {knowledge.scamPatterns.map((pattern, index) => (
                            <div key={index} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                                <div className="flex items-start">
                                    <div className="flex-shrink-0 w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center mr-4">
                                        <AlertTriangle className="w-6 h-6 text-red-600" />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-xl font-bold text-slate-900 mb-2">
                                            {pattern.title}
                                        </h3>
                                        <p className="text-slate-600 mb-4">
                                            {pattern.description}
                                        </p>

                                        {/* How It Works */}
                                        <div className="mb-4 bg-slate-50 p-4 rounded-lg">
                                            <p className="text-sm font-semibold text-slate-700 mb-1">
                                                How it works:
                                            </p>
                                            <p className="text-sm text-slate-600">
                                                {pattern.howItWorks}
                                            </p>
                                        </div>

                                        {/* Examples */}
                                        <div className="mb-4">
                                            <p className="text-sm font-semibold text-slate-700 mb-2">
                                                Known Examples:
                                            </p>
                                            <div className="flex flex-wrap gap-2">
                                                {pattern.examples.map((example, i) => (
                                                    <span
                                                        key={i}
                                                        className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-sm"
                                                    >
                                                        {example}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Red Flags */}
                                        <div>
                                            <p className="text-sm font-semibold text-slate-700 mb-2">
                                                🚩 Red Flags:
                                            </p>
                                            <div className="flex flex-wrap gap-2">
                                                {pattern.redFlags.map((flag, i) => (
                                                    <span
                                                        key={i}
                                                        className="bg-red-50 text-red-700 border border-red-100 px-3 py-1 rounded-full text-sm font-medium"
                                                    >
                                                        {flag}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Real Life Examples Tab */}
                {activeTab === 'examples' && (
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {knowledge.realLifeExamples.map((item, index) => (
                            <div key={index} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col">
                                <div className="mb-4">
                                    <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-600 mb-2">
                                        {item.type}
                                    </span>
                                    <h3 className="text-xl font-bold text-slate-900">{item.title}</h3>
                                    <p className="text-red-600 font-semibold text-sm">Est. Loss: {item.loss}</p>
                                </div>
                                <p className="text-slate-600 text-sm flex-grow">
                                    {item.story}
                                </p>
                            </div>
                        ))}
                    </div>
                )}

                {/* Legitimate vs Scam Tab */}
                {activeTab === 'comparison' && (
                    <div className="grid md:grid-cols-2 gap-6">
                        {/* Legitimate Column */}
                        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                            <div className="flex items-center mb-6">
                                <div className="w-10 h-10 bg-teal-50 rounded-lg flex items-center justify-center mr-3">
                                    <CheckCircle className="w-6 h-6 text-teal-600" />
                                </div>
                                <h3 className="text-2xl font-bold text-teal-700">
                                    Legitimate Platforms
                                </h3>
                            </div>
                            <ul className="space-y-3">
                                {knowledge.legitimateVsScam.legitimate.map((item, index) => (
                                    <li key={index} className="flex items-start">
                                        <CheckCircle className="w-5 h-5 text-teal-600 mr-3 mt-0.5 flex-shrink-0" />
                                        <span className="text-slate-700">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Scam Column */}
                        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                            <div className="flex items-center mb-6">
                                <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center mr-3">
                                    <XCircle className="w-6 h-6 text-red-600" />
                                </div>
                                <h3 className="text-2xl font-bold text-red-700">
                                    Scam Indicators
                                </h3>
                            </div>
                            <ul className="space-y-3">
                                {knowledge.legitimateVsScam.scam.map((item, index) => (
                                    <li key={index} className="flex items-start">
                                        <XCircle className="w-5 h-5 text-red-600 mr-3 mt-0.5 flex-shrink-0" />
                                        <span className="text-slate-700">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                )}

                {/* Red Flag Checklist Tab */}
                {activeTab === 'checklist' && (
                    <div className="space-y-6">
                        {knowledge.redFlagChecklist.map((section, index) => (
                            <div key={index} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                                <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center">
                                    <span className="w-8 h-8 bg-teal-50 rounded-lg flex items-center justify-center mr-3 text-teal-600 font-bold">
                                        {index + 1}
                                    </span>
                                    {section.category}
                                </h3>
                                <div className="space-y-2 ml-11">
                                    {section.checks.map((check, i) => (
                                        <label key={i} className="flex items-start hover:bg-slate-50 p-2 rounded cursor-pointer transition-colors">
                                            <input
                                                type="checkbox"
                                                className="mt-1 mr-3 w-4 h-4 text-teal-600 rounded focus:ring-teal-500"
                                            />
                                            <span className="text-slate-700">{check}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        ))}

                        <div className="bg-teal-50 border border-teal-200 p-4 rounded-lg">
                            <p className="text-teal-900 font-medium text-center">
                                💡 Tip: If you answer "Yes" to multiple red flag questions, proceed with extreme caution or avoid completely.
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}