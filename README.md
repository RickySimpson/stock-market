# Neopets Stock Market Price Highlighter - RS

A small Tampermonkey userscript that makes low-priced stocks easier to spot on the Neopets full stock list.

- Stocks priced at **15 NP** are highlighted **green**.
- Stocks priced at **16 NP** are highlighted **yellow**.
- The script only changes how the page looks. It does **not** buy stocks, click buttons, or submit forms.

## Requirements

- A supported browser such as Google Chrome, Microsoft Edge, or Firefox.
- The Tampermonkey browser extension.
- A Neopets account with access to the Stock Market page.

## Install from the downloaded ZIP

1. Download and extract the ZIP file.
2. Confirm that the extracted folder contains:
   - `neopets-stock-market-price-highlighter.user.js`
   - `README.md`
3. Open your browser and click the **Tampermonkey** extension icon.
4. Select **Dashboard**.
5. Open the **Utilities** tab.
6. Under **Import from file**, select **Choose File**.
7. Choose `neopets-stock-market-price-highlighter.user.js`.
8. Review the script and click **Install**.
9. Confirm that the script is enabled in the Tampermonkey dashboard.

## Install directly from GitHub

After the repository files have been uploaded, open this address in a browser with Tampermonkey installed:

https://raw.githubusercontent.com/RickySimpson/stock-market/main/neopets-stock-market-price-highlighter.user.js

Tampermonkey should open an installation page. Click **Install**.

## Allow the script to run on Neopets

Some browsers require explicit permission before Tampermonkey can run scripts on a website.

1. Open your browser's extension management page.
2. Select **Tampermonkey** and open its details.
3. Make sure Tampermonkey is enabled.
4. Enable **Allow User Scripts** if that option is shown.
5. Under **Site access**, allow Tampermonkey to read and change data on `neopets.com`.

The exact wording may differ slightly between Chrome, Edge, and Firefox.

## How to use it

1. Sign in to Neopets.
2. Open the full Stock Market list:

   https://www.neopets.com/stockmarket.phtml?type=list&full=true

3. The script runs automatically when the page loads.
4. Look for:
   - **Green rows** for stocks currently priced at **15 NP**.
   - **Yellow rows** for stocks currently priced at **16 NP**.

No extra buttons or settings are required.

## Automatic updates

The script is configured to check this GitHub repository for updates:

https://github.com/RickySimpson/stock-market

For automatic updates to work, keep the script in the repository with this exact filename:

`neopets-stock-market-price-highlighter.user.js`

When publishing a new version, update the `@version` number near the top of the userscript. Tampermonkey uses that number to determine whether an update is newer.

## Troubleshooting

### Nothing is highlighted

Check the following:

1. Make sure the script is enabled in the Tampermonkey dashboard.
2. Confirm that Tampermonkey has permission to run on `neopets.com`.
3. Make sure you are using the full stock list URL ending in `type=list&full=true`.
4. Refresh the page with `Ctrl + F5`.
5. Confirm that stocks priced at exactly 15 NP or 16 NP are currently listed.

### Tampermonkey does not open the installer

Download the `.user.js` file and import it manually from:

**Tampermonkey Dashboard > Utilities > Import from file**

### The script stopped working after a Neopets update

Neopets may have changed the page layout. Check the repository for a newer release or report the problem here:

https://github.com/RickySimpson/stock-market/issues

When reporting a problem, include:

- Your browser name.
- Your Tampermonkey version.
- A screenshot of the full stock list.
- Whether the script is enabled and has access to `neopets.com`.

## Privacy and account safety

This script runs locally in your browser and only changes the appearance of the Stock Market table. It does not request your password, send account information elsewhere, automate purchases, or submit Neopets forms.

## Repository structure

```text
README.md
neopets-stock-market-price-highlighter.user.js
```

## Author

Created by [RickySimpson](https://github.com/RickySimpson).
