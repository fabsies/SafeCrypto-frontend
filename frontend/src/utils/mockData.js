export const mockAnalyzeResult = (url) => {
    // Deterministic mock based on URL, or random if generic
    const isScam = url.toLowerCase().includes('scam') || url.toLowerCase().includes('free') || Math.random() > 0.5;

    if (isScam) {
        return {
            score: 85,
            risk: {
                level: 'HIGH',
                color: 'red',
                message: 'High Risk Detected',
                recommendation: 'Do not invest. This platform shows multiple signs of being a scam.'
            },
            analysis: {
                text: {
                    flagsDetected: [
                        { category: "Urgency", found: ["act now", "limited time"], severity: "HIGH", points: 20 },
                        { category: "Guaranteed Returns", found: ["100% profit"], severity: "CRITICAL", points: 30 }
                    ],
                    analysisDetails: { totalFlags: 2, criticalFlags: 1, highFlags: 1 }
                },
                url: {
                    issues: ["Domain registered < 1 month ago", "Free SSL certificate detected"],
                    domain: url || "unknown-domain.com"
                },
                knownScam: null
            }
        };
    } else {
        return {
            score: 15,
            risk: {
                level: 'LOW',
                color: 'green',
                message: 'Low Risk Detected',
                recommendation: 'No obvious red flags, but always do your own research.'
            },
            analysis: {
                text: {
                    flagsDetected: [],
                    analysisDetails: { totalFlags: 0, criticalFlags: 0, highFlags: 0 }
                },
                url: {
                    issues: [],
                    domain: url || "generic-exchange.com"
                },
                knownScam: null
            }
        };
    }
};

export const mockRecentReports = [
    {
        platform_name: "TokenRapid-X",
        url: "tokenrapid-x.io",
        scam_score: 92,
        reported_date: "2026-01-30",
        description: "Withdrawals blocked after initial deposit."
    },
    {
        platform_name: "SafeYeildFarm",
        url: "safeyield-farm.net",
        scam_score: 88,
        reported_date: "2026-01-29",
        description: "Fake audit badges and anonymous team."
    },
    {
        platform_name: "ElonGift",
        url: "elon-giveaway-official.com",
        scam_score: 98,
        reported_date: "2026-01-28",
        description: "Classic doubling scam asking for ETH deposits."
    },
    {
        platform_name: "GenericExchange",
        url: "generic-exchange-v2.com",
        scam_score: 45,
        reported_date: "2026-01-28",
        description: "Suspicious slippage, requires investigation."
    },
];

export const mockStats = {
    total_scams_detected: 12450,
    active_threats: 342,
    protected_funds: "$4.5M+"
};
