# OtpWindowLab

Replay anonymized OTP delivery timing to see which codes arrived after a resend or with too little usable time.

**OTP आने के बाद बचा समय देखें।**

[Download ZIP](https://github.com/rahulsharma7700/OtpWindowLab/archive/refs/heads/main.zip) · [Example input](example.csv) · [MIT license](LICENSE)

## Run offline

1. Extract the ZIP and open **index.html** in a recent browser. The built-in example runs immediately.
2. Keep the column names and order. Paste a table from a spreadsheet or open a UTF-8 CSV or TSV file.
3. Select **Analyze rows**. Review the highlighted results and export CSV or JSON.

हिन्दी में उपयोग करने के लिए ZIP निकालें और index.html खोलें। उदाहरण के अनुसार अपना डेटा डालें। Analyze rows दबाएँ और रिपोर्ट डाउनलोड करें।

## Input and assumptions

Use relative whole seconds from a shared origin, grouped by anonymous session. Use NA for missing delivery. Enter TTL in seconds. Each issuance immediately invalidates its predecessor. Less than 30 usable seconds is flagged. Never include phone numbers, tokens or codes.

```csv
session,issued,delivered,ttl
S1,0,65,180
S1,60,80,180
S2,5,180,180
S3,0,NA,120
S4,0,125,120
```

The example produces 5 results, with 4 marked for review. Expected statuses in order are **superseded**, **OK**, **short window**, **unknown delivery**, **expired**.

## Limits and privacy

- Runs locally without packages, analytics, remote APIs or sign-up. Reloading resets the example. Use synthetic identifiers for sensitive data.
- Up to 5,000 records and 1 MB per file. No blank fields. Leading and trailing whitespace is trimmed. Use decimal points without thousands separators. The preview shows up to 300 results. Exports include all results.
- CSV export prefixes text beginning with common spreadsheet formula characters with an apostrophe. Use JSON for exact string values. Review externally supplied files before opening them in spreadsheet software.
- Results depend on the supplied records and rules above. Investigate flags before taking action. This tool never modifies your source file.

## Test or contribute

Run `node --test test.mjs` with Node.js 22 or newer. Tests exercise the engine inside index.html and simulate the page controls with a minimal DOM. For changes, add a synthetic edge case and explain the expected result. Keep private business data out of issues and pull requests.

MIT licensed for personal and commercial use. Keep the copyright and license notice when redistributing.
