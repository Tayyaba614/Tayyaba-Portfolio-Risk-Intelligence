/* =====================================================
   ADVANCED PORTFOLIO ANALYTICS
   ANALYTICS.JS
   ===================================================== */

const AnalyticsEngine = {

    mean(data) {
        if (!data.length) return 0;

        return data.reduce((a, b) => a + b, 0)
            / data.length;
    },

    median(data) {
        if (!data.length) return 0;

        const sorted = [...data].sort((a, b) => a - b);

        const mid = Math.floor(sorted.length / 2);

        return sorted.length % 2
            ? sorted[mid]
            : (sorted[mid - 1] + sorted[mid]) / 2;
    },

    variance(data) {
        if (!data.length) return 0;

        const avg = this.mean(data);

        return data.reduce(
            (sum, value) => sum + (value - avg) ** 2,
            0
        ) / data.length;
    },

    standardDeviation(data) {
        return Math.sqrt(this.variance(data));
    },

    percentageChange(oldValue, newValue) {
        if (!oldValue) return 0;

        return ((newValue - oldValue) / oldValue) * 100;
    },

    calculateReturns(values) {
        if (values.length < 2) return [];

        return values.slice(1).map((value, index) => {
            const previous = values[index];

            return previous
                ? ((value - previous) / previous) * 100
                : 0;
        });
    },

    calculateVolatility(returns) {
        return this.standardDeviation(returns);
    },

    calculateSharpeRatio(returns, riskFreeRate = 0) {
        if (!returns.length) return 0;

        const average = this.mean(returns);
        const deviation = this.standardDeviation(returns);

        if (!deviation) return 0;

        return (average - riskFreeRate) / deviation;
    },

    calculateDrawdown(values) {
        if (!values.length) return 0;

        let peak = values[0];
        let maxDrawdown = 0;

        values.forEach(value => {
            peak = Math.max(peak, value);

            const drawdown = peak
                ? (value - peak) / peak
                : 0;

            maxDrawdown = Math.min(maxDrawdown, drawdown);
        });

        return maxDrawdown * 100;
    },

    calculateVaR(returns, confidence = 0.95) {
        if (!returns.length) return 0;

        const sorted = [...returns].sort((a, b) => a - b);

        const index = Math.floor(
            (1 - confidence) * sorted.length
        );

        return sorted[Math.max(0, index)];
    },

    movingAverage(data, window = 3) {
        return data.map((_, index) => {
            const start = Math.max(0, index - window + 1);
            const values = data.slice(start, index + 1);

            return this.mean(values);
        });
    },

    calculateCorrelation(x, y) {
        if (x.length !== y.length || x.length < 2) return 0;

        const meanX = this.mean(x);
        const meanY = this.mean(y);

        let numerator = 0;
        let denominatorX = 0;
        let denominatorY = 0;

        for (let i = 0; i < x.length; i++) {
            const dx = x[i] - meanX;
            const dy = y[i] - meanY;

            numerator += dx * dy;
            denominatorX += dx ** 2;
            denominatorY += dy ** 2;
        }

        const denominator = Math.sqrt(
            denominatorX * denominatorY
        );

        return denominator
            ? numerator / denominator
            : 0;
    },

    summary(data) {
        return {
            mean: this.mean(data),
            median: this.median(data),
            variance: this.variance(data),
            standardDeviation: this.standardDeviation(data),
            minimum: Math.min(...data),
            maximum: Math.max(...data)
        };
    }

};

window.AnalyticsEngine = AnalyticsEngine;
