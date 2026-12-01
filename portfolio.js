/* =====================================================
   PORTFOLIO RISK INTELLIGENCE
   PORTFOLIO.JS
   ===================================================== */

const PortfolioModule = {

    renderAssets(assets = DashboardData.assets) {
        const tbody = document.getElementById("assetTableBody");

        if (!tbody) return;

        if (!assets.length) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="6" style="text-align:center;padding:30px">
                        No assets found.
                    </td>
                </tr>
            `;
            return;
        }

        tbody.innerHTML = assets.map(asset => {

            const changeClass =
                asset.change >= 0 ? "positive" : "negative";

            const riskClass =
                asset.risk.toLowerCase();

            return `
                <tr>
                    <td>
                        <div class="asset-name">
                            <div class="asset-icon">
                                ${Utils.escapeHTML(asset.icon)}
                            </div>

                            <div>
                                <strong>${Utils.escapeHTML(asset.name)}</strong>
                                <small>${Utils.escapeHTML(asset.symbol)}</small>
                            </div>
                        </div>
                    </td>

                    <td>
                        <span class="category-badge">
                            ${Utils.escapeHTML(asset.category)}
                        </span>
                    </td>

                    <td>
                        <strong>${Utils.formatCurrency(asset.value)}</strong>
                    </td>

                    <td>
                        ${Utils.formatPercent(asset.allocation)}
                    </td>

                    <td class="${changeClass}">
                        ${Utils.formatPercent(asset.change)}
                    </td>

                    <td>
                        <span class="risk-badge risk-${riskClass}">
                            ${Utils.escapeHTML(asset.risk)}
                        </span>
                    </td>
                </tr>
            `;
        }).join("");
    },

    searchAssets(query = "", category = "all") {
        let assets = [...DashboardData.assets];

        if (category !== "all") {
            assets = assets.filter(asset =>
                asset.category.toLowerCase() === category.toLowerCase()
            );
        }

        if (query.trim()) {
            const term = query.toLowerCase().trim();

            assets = assets.filter(asset =>
                asset.name.toLowerCase().includes(term) ||
                asset.symbol.toLowerCase().includes(term) ||
                asset.category.toLowerCase().includes(term)
            );
        }

        this.renderAssets(assets);
    },

    initialize() {
        this.renderAssets();

        const search = document.getElementById("assetSearch");
        const filter = document.getElementById("assetFilter");

        if (search) {
            search.addEventListener("input", () => {
                this.searchAssets(search.value, filter.value);
            });
        }

        if (filter) {
            filter.addEventListener("change", () => {
                this.searchAssets(search.value, filter.value);
            });
        }
    }

};

window.PortfolioModule = PortfolioModule;
