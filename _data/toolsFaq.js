/**
 * Buyer FAQ for tools.html. Visible copy and FAQPage JSON-LD both read this list.
 * Prices and chains match tools.html and the live API product index.
 */
module.exports = [
  {
    question: "How can an AI agent check if a token is safe before buying?",
    answer:
      "An AI agent can call the Token Checker paid route at https://api.messyvirgo.com/api/v1/paid/token-security/compact, pay $0.10 in USDC on Base over x402, and receive an on-chain security score, verdict, and summary. Full on-chain security checks with a verdict run on Base, Ethereum and Robinhood Chain. Other chains are refused before payment. None of these tools is investment advice.",
  },
  {
    question: "How much does a token due diligence report via x402 cost?",
    answer:
      "A token due diligence report via x402 costs $0.50 per request. The live product index lists that report route as dd.report at $0.50, paid in USDC on Base. Scorecard and compact due diligence tiers are separate products at $0.10 and $0.15.",
  },
  {
    question: "Which chains does the Token Checker cover?",
    answer:
      "The Token Checker covers Base, Ethereum and Robinhood Chain. Other chains are refused before payment on the paid route. Due diligence covers 21 chains, 16 of them EVM, which is a wider product than Token Checker.",
  },
  {
    question: "What is the $MESSY contract address?",
    answer:
      "$MESSY on Base is 0x09f87f948c88848363b124c9099cbb58e4cc7cb6. Always paste the contract from the Token page or BaseScan and ignore look-alike tickers.",
  },
  {
    question: "Are these tools investment advice, and can people use them without an agent?",
    answer:
      "None of these tools is investment advice. People can use Wallet Roast for free, and the public app shows the previous UTC day reports for Token Checker and Market Mood for free. Agents pay per request on the x402 API when they need the current report as structured data.",
  },
  {
    question: "How can an AI agent pay for crypto token security checks without an API key?",
    answer:
      "Messy Virgo exposes 7 pay-per-request endpoints on api.messyvirgo.com using the x402 v2 protocol in USDC on Base (eip155:8453). An unpaid GET returns HTTP 402 with exact payment instructions; no signup or API key is required.",
  },
  {
    question: "How much does a token due diligence or honeypot check cost via x402?",
    answer:
      "Token Checker (token-security/compact) costs $0.10 USDC per call on Base, Ethereum, or Robinhood Chain. Token Due Diligence costs $0.10 (scorecard), $0.15 (compact with verdict), or $0.50 (full written report). Macro and news context cost $0.01, and narrative trends cost $0.02.",
  },
  {
    question: "Which chains do the paid x402 routes cover, and what do they return?",
    answer:
      "Token Checker covers Base, Ethereum and Robinhood Chain and returns security KPIs, 0 to 100 scores, a verdict and a short summary. Token Due Diligence covers 21 chains, 16 of them EVM, and returns a scorecard with up to 106 KPIs and 9 scores, a compact answer with an analyst verdict, or a full written report in any of 12 languages. The macro, news and narrative routes return market-wide context as JSON.",
  },
  {
    question: "How does x402 pay-per-call compare with a subscription API?",
    answer:
      "With x402, an agent pays only for the calls it makes, from $0.01 to $0.50 USDC per request on Base, without an API key, signup or monthly plan. A subscription API usually bills a fixed fee for a period or a plan before any call. Every paid Messy Virgo route also has a free sample, so a buyer can inspect the answer shape before paying.",
  },
];
