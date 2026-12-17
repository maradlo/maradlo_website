// Whole euros the way each language writes them: 2 000 € and €2,000. Separate file, because the calculator also loads it in the browser.
export const euro = (lang) => new Intl.NumberFormat(lang, { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
