/* =====================================================
   PORTFOLIO RISK INTELLIGENCE
   DATA.JS
   ===================================================== */

const DashboardData = {

    portfolio: {
        totalValue: 125000,
        investedCapital: 112550,
        profit: 12450,
        returnPercent: 12.45,
        riskScore: 42,
        volatility: 14.82,
        var95: -4250,
        drawdown: -8.24,
        sharpeRatio: 1.42,
        beta: 0.86
    },

    performance: {
        labels: [
            "Jan", "Feb", "Mar", "Apr",
            "May", "Jun", "Jul", "Aug",
            "Sep", "Oct", "Nov", "Dec"
        ],

        portfolio: [
            100000, 103200, 101500, 105800,
            109400, 108200, 113500, 116800,
            114200, 119500, 122400, 125000
        ],

        benchmark: [
            100000, 101800, 103500, 104200,
            106100, 108300, 109800, 111200,
            112600, 114100, 116300, 118200
        ]
    },

    allocation: [
        { name: "Equities", value: 42, color: "#8b7cff" },
        { name: "Fixed Income", value: 24, color: "#42c6f5" },
        { name: "Real Estate", value: 14, color: "#39d9a2" },
        { name: "Commodities", value: 12, color: "#ffb86c" },
        { name: "Cash", value: 8, color: "#ff6b81" }
    ],

    assets: [
        {
            name: "Apple Inc.",
            symbol: "AAPL",
            category: "Stocks",
            value: 18500,
            allocation: 14.8,
            change: 8.42,
            risk: "Moderate",
            icon: "A"
        },
        {
            name: "Microsoft",
            symbol: "MSFT",
            category: "Stocks",
            value: 15200,
            allocation: 12.16,
            change: 11.25,
            risk: "Moderate",
            icon: "M"
        },
        {
            name: "US Treasury",
            symbol: "UST",
            category: "Bonds",
            value: 22000,
            allocation: 17.6,
            change: 3.15,
            risk: "Low",
            icon: "T"
        },
        {
            name: "Corporate Bonds",
            symbol: "CB",
            category: "Bonds",
            value: 8000,
            allocation: 6.4,
            change: 2.85,
            risk: "Low",
            icon: "B"
        },
        {
            name: "Real Estate Fund",
            symbol: "REIT",
            category: "Real Estate",
            value: 17500,
            allocation: 14,
            change: 5.30,
            risk: "Moderate",
            icon: "R"
        },
        {
            name: "Gold",
            symbol: "GOLD",
            category: "Commodities",
            value: 15000,
            allocation: 12,
            change: 6.75,
            risk: "Moderate",
            icon: "G"
        },
        {
            name: "Cash Reserve",
            symbol: "CASH",
            category: "Cash",
            value: 10000,
            allocation: 8,
            change: 0.50,
            risk: "Low",
            icon: "C"
        },
        {
            name: "Energy ETF",
            symbol: "ENER",
            category: "Stocks",
            value: 19000,
            allocation: 15.2,
            change: -2.35,
            risk: "High",
            icon: "E"
        }
    ],

    risk: {
        labels: [
            "Market",
            "Credit",
            "Liquidity",
            "Operational",
            "Concentration"
        ],

        values: [72, 38, 45, 29, 56],

        metrics: {
            var95: -4250,
            drawdown: -8.24,
            sharpe: 1.42,
            beta: 0.86,
            volatility: 14.82
        }
    },

    monthlyReturns: [
        2.4, 3.2, -1.7, 4.1,
        2.8, -1.1, 4.9, 2.5,
        -2.2, 4.7, 2.6, 2.1
    ],

    activity: [
        {
            title: "Portfolio Analysis Updated",
            description: "Portfolio metrics refreshed",
            type: "success",
            date: "Today"
        },
        {
            title: "Risk Assessment Completed",
            description: "Risk categories evaluated",
            type: "info",
            date: "Today"
        },
        {
            title: "Performance Report Generated",
            description: "Annual performance report prepared",
            type: "success",
            date: "Yesterday"
        },
        {
            title: "Asset Allocation Reviewed",
            description: "Portfolio distribution reviewed",
            type: "warning",
            date: "Yesterday"
        }
    ]

};

window.DashboardData = DashboardData;
