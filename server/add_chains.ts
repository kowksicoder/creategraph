// Mapping of categories to appropriate chains
const categoryToChain: Record<string, string> = {
  "Zora": "Ethereum",
  "Base": "Base",
  "Farcaster": "Ethereum",
  "Clanker": "Base",
  "Pumpfun": "Solana"
};

console.log(JSON.stringify(categoryToChain));
