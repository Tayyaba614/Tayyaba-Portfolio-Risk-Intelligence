/* =====================================================
   PORTFOLIO RISK INTELLIGENCE
   CHARTS.JS
   ===================================================== */

const Charts = {

    instances: {},

    destroy(id) {
        if (this.instances[id]) {
            this.instances[id].destroy();
            delete this.instances[id];
        }
    },

    commonOptions() {
        return {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            }
        };
    },

    createPerformanceChart() {
        const canvas = document.getElementById("performanceChart");

        if (!canvas) return;

        this.destroy("performance");

        const data = DashboardData.performance;

        this.instances.performance = new Chart(canvas, {
            type: "line",

            data: {
                labels: data.labels,

                datasets: [
                    {
                        label: "Portfolio",
                        data: data.portfolio,
                        borderColor: "#8b7cff",
                        backgroundColor: "rgba(139,124,255,.12)",
                        fill: true,
                        tension: .4,
                        borderWidth: 2,
                        pointRadius: 2
                    },
                    {
                        label: "Benchmark",
                        data: data.benchmark,
                        borderColor: "#42c6f5",
                        backgroundColor: "transparent",
                        fill: false,
                        tension: .4,
                        borderWidth: 2,
                        pointRadius: 0,
                        borderDash: [5, 5]
                    }
                ]
            },

            options: {
                ...this.commonOptions(),

                interaction: {
                    intersect: false,
                    mode: "index"
                },

                scales: {
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: "#8290aa"
                        }
                    },

                    y: {
                        grid: {
                            color: "rgba(255,255,255,.05)"
                        },
                        ticks: {
                            color: "#8290aa",
                            callback: value =>
                                "$" + (value / 1000) + "k"
                        }
                    }
                }
            }
        });
    },

    createAllocationChart() {
        const canvas = document.getElementById("allocationChart");

        if (!canvas) return;

        this.destroy("allocation");

        const allocation = DashboardData.allocation;

        this.instances.allocation = new Chart(canvas, {
            type: "doughnut",

            data: {
                labels: allocation.map(item => item.name),

                datasets: [{
                    data: allocation.map(item => item.value),
                    backgroundColor: allocation.map(item => item.color),
                    borderWidth: 0,
                    hoverOffset: 6
                }]
            },

            options: {
                ...this.commonOptions(),

                cutout: "72%",

                plugins: {
                    legend: {
                        display: false
                    },

                    tooltip: {
                        callbacks: {
                            label: context =>
                                `${context.label}: ${context.raw}%`
                        }
                    }
                }
            }
        });

        this.renderAllocationLegend();
    },

    renderAllocationLegend() {
        const container = document.getElementById("allocationLegend");

        if (!container) return;

        container.innerHTML = DashboardData.allocation
            .map(item => `
                <div class="legend-item">
                    <span class="legend-dot"
                        style="background:${item.color}"></span>

                    <span>${Utils.escapeHTML(item.name)}</span>

                    <strong class="legend-value">
                        ${item.value}%
                    </strong>
                </div>
            `)
            .join("");
    },

    createRiskChart() {
        const canvas = document.getElementById("riskChart");

        if (!canvas) return;

        this.destroy("risk");

        const data = DashboardData.risk;

        this.instances.risk = new Chart(canvas, {
            type: "bar",

            data: {
                labels: data.labels,

                datasets: [{
                    label: "Risk Score",
                    data: data.values,
                    backgroundColor: [
                        "#ff6b81",
                        "#8b7cff",
                        "#42c6f5",
                        "#39d9a2",
                        "#ffb86c"
                    ],
                    borderRadius: 6,
                    barThickness: 25
                }]
            },

            options: {
                ...this.commonOptions(),

                indexAxis: "y",

                scales: {
                    x: {
                        min: 0,
                        max: 100,
                        grid: {
                            color: "rgba(255,255,255,.05)"
                        },
                        ticks: {
                            color: "#8290aa"
                        }
                    },

                    y: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: "#8290aa"
                        }
                    }
                }
            }
        });
    },

    createVolatilityChart() {
        const canvas = document.getElementById("volatilityChart");

        if (!canvas) return;

        this.destroy("volatility");

        const assets = DashboardData.assets;

        this.instances.volatility = new Chart(canvas, {
            type: "scatter",

            data: {
                datasets: [{
                    label: "Portfolio Assets",

                    data: assets.map(asset => ({
                        x: Math.abs(asset.change),
                        y: asset.value
                    })),

                    backgroundColor: "#8b7cff",
                    pointRadius: 6,
                    pointHoverRadius: 9
                }]
            },

            options: {
                ...this.commonOptions(),

                scales: {
                    x: {
                        title: {
                            display: true,
                            text: "Absolute Return (%)",
                            color: "#8290aa"
                        },
                        grid: {
                            color: "rgba(255,255,255,.05)"
                        },
                        ticks: {
                            color: "#8290aa"
                        }
                    },

                    y: {
                        title: {
                            display: true,
                            text: "Asset Value ($)",
                            color: "#8290aa"
                        },
                        grid: {
                            color: "rgba(255,255,255,.05)"
                        },
                        ticks: {
                            color: "#8290aa"
                        }
                    }
                }
            }
        });
    },

    initialize() {
        this.createPerformanceChart();
        this.createAllocationChart();
        this.createRiskChart();
        this.createVolatilityChart();
    }

};

window.Charts = Charts;
