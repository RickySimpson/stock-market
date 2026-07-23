// ==UserScript==
// @name         Neopets Stock Market Price Highlighter - RS
// @namespace    https://github.com/RickySimpson/stock-market
// @version      1.0.0
// @description  Highlights stock-list rows priced at exactly 15 NP in green and exactly 16 NP in yellow. Display-only; never buys stocks or submits forms.
// @author       RickySimpson
// @homepageURL  https://github.com/RickySimpson/stock-market
// @supportURL   https://github.com/RickySimpson/stock-market/issues
// @updateURL    https://raw.githubusercontent.com/RickySimpson/stock-market/main/neopets-stock-market-price-highlighter.user.js
// @downloadURL  https://raw.githubusercontent.com/RickySimpson/stock-market/main/neopets-stock-market-price-highlighter.user.js
// @match        *://*.neopets.com/stockmarket.phtml*
// @grant        GM_addStyle
// @run-at       document-idle
// @noframes
// ==/UserScript==

(() => {
    'use strict';

    const SCRIPT_PREFIX = '[Stock Market Price Highlighter - RS]';
    const PRICE_15_CLASS = 'np-rs-stock-price-15';
    const PRICE_16_CLASS = 'np-rs-stock-price-16';
    const HIGHLIGHT_ATTRIBUTE = 'data-np-rs-stock-price';

    addStyles();
    highlightStockRows();
    watchForPageChanges();

    /**
     * Highlights complete stock rows based on the current-price column.
     *
     * This script only changes the page display. It does not click links,
     * purchase shares, submit forms, or perform any other account action.
     */
    function highlightStockRows() {
        if (!isFullStockListPage()) return;

        for (const table of document.querySelectorAll('table')) {
            const tableInfo = identifyStockTable(table);
            if (!tableInfo) continue;

            const { headerRowIndex, priceColumnIndex } = tableInfo;
            const rows = Array.from(table.rows);

            for (let rowIndex = headerRowIndex + 1; rowIndex < rows.length; rowIndex += 1) {
                const row = rows[rowIndex];
                const cells = Array.from(row.cells);

                clearHighlight(row);

                if (cells.length <= priceColumnIndex) continue;
                if (!looksLikeStockRow(row)) continue;

                const price = parsePrice(cells[priceColumnIndex].textContent);

                if (price === 15) {
                    applyHighlight(row, PRICE_15_CLASS, 15);
                } else if (price === 16) {
                    applyHighlight(row, PRICE_16_CLASS, 16);
                }
            }
        }
    }

    function isFullStockListPage() {
        const url = new URL(window.location.href);
        return url.pathname.endsWith('/stockmarket.phtml')
            && url.searchParams.get('type') === 'list'
            && url.searchParams.get('full') === 'true';
    }

    /**
     * Finds the stock table and its current-price column by reading headers.
     * The column-six fallback supports the long-standing classic stock table.
     */
    function identifyStockTable(table) {
        const rows = Array.from(table.rows);

        for (let rowIndex = 0; rowIndex < rows.length; rowIndex += 1) {
            const headerCells = Array.from(rows[rowIndex].cells);
            const headers = headerCells.map((cell) => normalizeText(cell.textContent));

            const hasStockIdentityHeader = headers.some((header) => (
                header === 'ticker'
                || header === 'company'
                || header === 'company name'
            ));

            let priceColumnIndex = headers.findIndex((header) => (
                header === 'current price'
                || header === 'current'
                || header === 'curr price'
                || header === 'price'
            ));

            if (hasStockIdentityHeader && priceColumnIndex !== -1) {
                return { headerRowIndex: rowIndex, priceColumnIndex };
            }

            // Classic full-list layout: the current price is the sixth cell.
            if (hasStockIdentityHeader && headerCells.length > 5) {
                priceColumnIndex = 5;
                return { headerRowIndex: rowIndex, priceColumnIndex };
            }
        }

        return null;
    }

    function looksLikeStockRow(row) {
        const links = Array.from(row.querySelectorAll('a[href]'));

        return links.some((link) => {
            const href = link.getAttribute('href') || '';
            return /stockmarket\.phtml/i.test(href)
                && (/ticker=/i.test(href) || /type=(?:buy|profile)/i.test(href));
        });
    }

    function parsePrice(value) {
        const normalized = String(value)
            .replace(/\u00a0/g, ' ')
            .replace(/,/g, '')
            .trim();

        const match = normalized.match(/^(\d+)\s*(?:NP)?$/i);
        return match ? Number.parseInt(match[1], 10) : null;
    }

    function normalizeText(value) {
        return String(value)
            .replace(/\u00a0/g, ' ')
            .replace(/\s+/g, ' ')
            .trim()
            .toLocaleLowerCase('en-US');
    }

    function applyHighlight(row, className, price) {
        row.classList.add(className);
        row.setAttribute(HIGHLIGHT_ATTRIBUTE, String(price));
        row.title = `Current stock price: ${price} NP`;
    }

    function clearHighlight(row) {
        row.classList.remove(PRICE_15_CLASS, PRICE_16_CLASS);
        row.removeAttribute(HIGHLIGHT_ATTRIBUTE);

        if (/^Current stock price: (?:15|16) NP$/.test(row.title)) {
            row.removeAttribute('title');
        }
    }

    function watchForPageChanges() {
        const observer = new MutationObserver((mutations) => {
            const containsAddedContent = mutations.some((mutation) => (
                mutation.type === 'childList' && mutation.addedNodes.length > 0
            ));

            if (!containsAddedContent) return;

            window.clearTimeout(watchForPageChanges.timerId);
            watchForPageChanges.timerId = window.setTimeout(() => {
                try {
                    highlightStockRows();
                } catch (error) {
                    console.warn(SCRIPT_PREFIX, 'Could not refresh stock highlights safely.', error);
                }
            }, 100);
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true,
        });
    }

    function addStyles() {
        GM_addStyle(`
            tr.${PRICE_15_CLASS} > td {
                background-color: #bff0bf !important;
            }

            tr.${PRICE_16_CLASS} > td {
                background-color: #fff1a8 !important;
            }

            tr.${PRICE_15_CLASS} > td:first-child {
                box-shadow: inset 5px 0 0 #238823;
            }

            tr.${PRICE_16_CLASS} > td:first-child {
                box-shadow: inset 5px 0 0 #d6a700;
            }

            tr.${PRICE_15_CLASS}:hover > td {
                background-color: #a9e7a9 !important;
            }

            tr.${PRICE_16_CLASS}:hover > td {
                background-color: #ffe77a !important;
            }
        `);
    }
})();
