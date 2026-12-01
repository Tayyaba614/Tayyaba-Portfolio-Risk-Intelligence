/* =====================================================
   PORTFOLIO RISK INTELLIGENCE
   MAIN CONTROLLER - SCRIPT.JS
   ===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    /* -----------------------------------------
       INITIALIZE APPLICATION
    ----------------------------------------- */

    function initializeDashboard() {

        updateKPIs();

        PortfolioModule.initialize();

        RiskModule.initialize();

        Charts.initialize();

        renderActivity();

        initializeNavigation();

        initializeSidebar();

        initializeTheme();

        initializeActions();

        updateFooter();

        console.log("Portfolio Risk Intelligence initialized.");
    }

    /* -----------------------------------------
       KPI CARDS
    ----------------------------------------- */

    function updateKPIs() {

        const data = DashboardData.portfolio;

        setText("totalPortfolio",
            Utils.formatCurrency(data.totalValue));

        setText("totalReturn",
            "+" + Utils.formatCurrency(data.profit));

        setText("riskScore", data.riskScore);

        setText("volatility",
            Utils.formatPercent(data.volatility));

        setText("performanceValue",
            Utils.formatCurrency(data.totalValue));

        setText("portfolioChange",
            Utils.formatPercent(data.returnPercent));

    }

    function setText(id, value) {
        const element = document.getElementById(id);

        if (element) {
            element.textContent = value;
        }
    }

    /* -----------------------------------------
       ACTIVITY LOG
    ----------------------------------------- */

    function renderActivity() {

        const container = document.getElementById("activityList");

        if (!container) return;

        container.innerHTML = DashboardData.activity.map(item => {

            const icon =
                item.type === "success" ? "✓" :
                item.type === "warning" ? "!" : "◈";

            return `
                <div class="activity-item">
                    <div class="activity-icon">${icon}</div>

                    <div>
                        <strong>${Utils.escapeHTML(item.title)}</strong>

                        <p>${Utils.escapeHTML(item.description)}</p>

                        <time>${Utils.escapeHTML(item.date)}</time>
                    </div>
                </div>
            `;
        }).join("");
    }

    /* -----------------------------------------
       NAVIGATION
    ----------------------------------------- */

    function initializeNavigation() {

        const navItems =
            document.querySelectorAll(".nav-item");

        navItems.forEach(item => {

            item.addEventListener("click", () => {

                navItems.forEach(nav =>
                    nav.classList.remove("active")
                );

                item.classList.add("active");

                const section = item.dataset.section;

                if (section === "overview") {
                    window.scrollTo({
                        top: 0,
                        behavior: "smooth"
                    });
                }

                if (section === "portfolio" || section === "assets") {
                    document.getElementById("assets")
                        ?.scrollIntoView({ behavior: "smooth" });
                }

                if (section === "analytics") {
                    document.querySelector(".analytics-grid")
                        ?.scrollIntoView({ behavior: "smooth" });
                }

                if (section === "risk") {
                    document.querySelector(".metrics-panel")
                        ?.scrollIntoView({ behavior: "smooth" });
                }

                if (section === "activity") {
                    document.getElementById("activity")
                        ?.scrollIntoView({ behavior: "smooth" });
                }

                if (section === "reports") {
                    generateReport();
                }

                closeSidebar();

            });

        });

    }

    /* -----------------------------------------
       MOBILE SIDEBAR
    ----------------------------------------- */

    function initializeSidebar() {

        const sidebar = document.getElementById("sidebar");
        const overlay = document.getElementById("sidebarOverlay");

        document.getElementById("menuToggle")
            ?.addEventListener("click", () => {
                sidebar.classList.add("open");
                overlay.classList.add("show");
            });

        document.getElementById("sidebarClose")
            ?.addEventListener("click", closeSidebar);

        overlay?.addEventListener("click", closeSidebar);
    }

    function closeSidebar() {
        document.getElementById("sidebar")
            ?.classList.remove("open");

        document.getElementById("sidebarOverlay")
            ?.classList.remove("show");
    }

    /* -----------------------------------------
       THEME
    ----------------------------------------- */

    function initializeTheme() {

        const savedTheme =
            localStorage.getItem("dashboard-theme");

        if (savedTheme === "light") {
            document.body.classList.add("light-theme");
        }

        document.getElementById("themeToggle")
            ?.addEventListener("click", () => {

                document.body.classList.toggle("light-theme");

                const theme =
                    document.body.classList.contains("light-theme")
                        ? "light"
                        : "dark";

                localStorage.setItem(
                    "dashboard-theme",
                    theme
                );
            });
    }

    /* -----------------------------------------
       ACTION BUTTONS
    ----------------------------------------- */

    function initializeActions() {

        document.getElementById("refreshButton")
            ?.addEventListener("click", refreshDashboard);

        document.getElementById("exportButton")
            ?.addEventListener("click", exportData);

        document.getElementById("reportButton")
            ?.addEventListener("click", generateReport);

        document.getElementById("performanceRange")
            ?.addEventListener("change", changePerformanceRange);
    }

    /* -----------------------------------------
       REFRESH
    ----------------------------------------- */

    function refreshDashboard() {

        updateKPIs();

        PortfolioModule.renderAssets();

        RiskModule.initialize();

        Charts.initialize();

        renderActivity();

        Utils.notify("Dashboard refreshed.");
    }

    /* -----------------------------------------
       EXPORT
    ----------------------------------------- */

    function exportData() {

        Utils.downloadJSON(
            DashboardData,
            "portfolio-risk-data.json"
        );

        Utils.notify("Dataset export started.");
    }

    /* -----------------------------------------
       REPORT
    ----------------------------------------- */

    function generateReport() {

        const data = DashboardData.portfolio;

        const report = `
PORTFOLIO RISK INTELLIGENCE
Dashboard Summary
Generated: ${new Date().toLocaleString()}

Portfolio Value: ${data.totalValue}
Invested Capital: ${data.investedCapital}
Total Return: ${data.profit}
Return Percentage: ${data.returnPercent}%
Risk Score: ${data.riskScore}/100
Volatility: ${data.volatility}%
VaR 95%: ${data.var95}
Maximum Drawdown: ${data.drawdown}%
Sharpe Ratio: ${data.sharpeRatio}
Beta: ${data.beta}

NOTE:
This report contains demonstration data.
It is not a real financial report.
        `;

        Utils.downloadJSON({
            generatedAt: new Date().toISOString(),
            portfolio: data,
            assets: DashboardData.assets,
            risk: DashboardData.risk,
            reportText: report
        }, "portfolio-risk-report.json");

    }

    /* -----------------------------------------
       PERFORMANCE RANGE
    ----------------------------------------- */

    function changePerformanceRange(event) {

        const range = event.target.value;

        const labels = DashboardData.performance.labels;
        const values = DashboardData.performance.portfolio;
        const benchmarks = DashboardData.performance.benchmark;

        let count = 12;

        if (range === "1M") count = 2;
        if (range === "3M") count = 4;
        if (range === "6M") count = 6;

        const slicedLabels = labels.slice(-count);
        const slicedValues = values.slice(-count);
        const slicedBenchmarks = benchmarks.slice(-count);

        const chart = Charts.instances.performance;

        if (!chart) return;

        chart.data.labels = slicedLabels;

        chart.data.datasets[0].data = slicedValues;
        chart.data.datasets[1].data = slicedBenchmarks;

        chart.update();
    }

    /* -----------------------------------------
       FOOTER
    ----------------------------------------- */

    function updateFooter() {
        setText("footerYear", new Date().getFullYear());
    }

    /* -----------------------------------------
       START
    ----------------------------------------- */

    initializeDashboard();

});
