/* =====================================================
   PORTFOLIO RISK INTELLIGENCE
   RISK.JS
   ===================================================== */

const RiskModule = {

    getRiskLabel(score) {
        if (score < 30) return "Low";
        if (score < 60) return "Moderate";
        return "High";
    },

    getRiskClass(score) {
        if (score < 30) return "risk-low";
        if (score < 60) return "risk-moderate";
        return "risk-high";
    },

    renderMetrics() {
        const metrics = DashboardData.risk.metrics;

        const elements = {
            varValue: Utils.getElement("varValue"),
            drawdownValue: Utils.getElement("drawdownValue"),
            sharpeValue: Utils.getElement("sharpeValue"),
            betaValue: Utils.getElement("betaValue")
        };

        if (elements.varValue) {
            elements.varValue.textContent =
                Utils.formatCurrency(metrics.var95);
        }

        if (elements.drawdownValue) {
            elements.drawdownValue.textContent =
                Utils.formatPercent(metrics.drawdown);
        }

        if (elements.sharpeValue) {
            elements.sharpeValue.textContent =
                metrics.sharpe.toFixed(2);
        }

        if (elements.betaValue) {
            elements.betaValue.textContent =
                metrics.beta.toFixed(2);
        }
    },

    updateRiskScore() {
        const score = DashboardData.portfolio.riskScore;

        const element = Utils.getElement("riskScore");

        if (element) {
            element.innerHTML = `
                ${score}
                <small>/ 100</small>
            `;
        }
    },

    initialize() {
        this.renderMetrics();
        this.updateRiskScore();
    }

};

window.RiskModule = RiskModule;
