/* =====================================================
   PORTFOLIO RISK INTELLIGENCE
   UTILS.JS
   ===================================================== */

const Utils = {

    formatCurrency(value) {
        return new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
            maximumFractionDigits: 0
        }).format(Number(value) || 0);
    },

    formatPercent(value) {
        const number = Number(value) || 0;

        return `${number >= 0 ? "+" : ""}${number.toFixed(2)}%`;
    },

    formatNumber(value, decimals = 2) {
        return Number(value || 0).toLocaleString("en-US", {
            maximumFractionDigits: decimals
        });
    },

    escapeHTML(value) {
        return String(value ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    },

    downloadJSON(data, filename = "dashboard-data.json") {
        const blob = new Blob(
            [JSON.stringify(data, null, 2)],
            { type: "application/json" }
        );

        this.downloadBlob(blob, filename);
    },

    downloadCSV(data, filename = "assets.csv") {
        if (!Array.isArray(data) || !data.length) return;

        const headers = Object.keys(data[0]);

        const escapeCell = value =>
            `"${String(value ?? "").replace(/"/g, '""')}"`;

        const csv = [
            headers.map(escapeCell).join(","),
            ...data.map(row =>
                headers.map(key => escapeCell(row[key])).join(",")
            )
        ].join("\n");

        const blob = new Blob([csv], {
            type: "text/csv;charset=utf-8"
        });

        this.downloadBlob(blob, filename);
    },

    downloadBlob(blob, filename) {
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = filename;

        document.body.appendChild(link);
        link.click();
        link.remove();

        setTimeout(() => URL.revokeObjectURL(url), 1000);
    },

    notify(message) {
        alert(message);
    },

    today() {
        return new Date().toLocaleDateString();
    },

    debounce(callback, delay = 250) {
        let timer;

        return (...args) => {
            clearTimeout(timer);
            timer = setTimeout(() => callback(...args), delay);
        };
    },

    getElement(id) {
        return document.getElementById(id);
    }

};

window.Utils = Utils;
