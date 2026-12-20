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
];
