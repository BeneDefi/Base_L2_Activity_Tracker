export type Tx = {
  blockNumber: string;
  timeStamp: string; // unix seconds
  hash: string;
  nonce: string;
  blockHash: string;
  transactionIndex: string;
  from: string;
  to: string | null;
  value: string; // in wei
  gas: string;
  gasPrice: string;
  isError: string;
  txreceipt_status?: string;
  input: string;
  contractAddress: string;
  cumulativeGasUsed: string;
  txFee?: string;
  gasUsed: string;
  confirmations: string;
};

export type AccountBalanceResponse = {
  status: string;
  message: string;
  result: string; // balance in wei
};

const BASE_BLOCKSCOUT_API = "https://base.blockscout.com/api";

// Helper to call Blockscout (Etherscan-compatible)
async function callBlockscout<T>(params: Record<string, string>): Promise<T> {
  const qs = new URLSearchParams(params);
  const url = `${BASE_BLOCKSCOUT_API}?${qs.toString()}`;
  const res = await fetch(url, { next: { revalidate: 30 } });
  if (!res.ok) throw new Error(`Network error ${res.status}`);
  const data = (await res.json()) as T & { status?: string; message?: string };
  // Some endpoints return status/message; do basic sanity check if present
  if ((data as any)?.status === "0") {
    // Blockscout sometimes returns status 0 for empty results; don't throw on txlist no-txs case
    const message = (data as any)?.message || "Unknown error";
    if (!message.toLowerCase().includes("no transactions found")) {
      throw new Error(message);
    }
  }
  return data as T;
}

export async function getEthBalance(address: string) {
  const data = await callBlockscout<AccountBalanceResponse>({
    module: "account",
    action: "balance",
    address,
    tag: "latest",
  });
  return data.result; // wei
}

export async function getNormalTxs(address: string): Promise<Tx[]> {
  const data = await callBlockscout<{ status: string; message: string; result: Tx[] }>({
    module: "account",
    action: "txlist",
    address,
    startblock: "0",
    endblock: "99999999",
    sort: "desc",
  });
  return data.result || [];
}

export function toChecksum(addr: string) {
  // For simplicity without ethers.js, normalize to lowercase
  return addr.trim().toLowerCase();
}

export function formatEthFromWei(wei: string): string {
  // Avoid bigint for leading zeros; use decimal division
  try {
    const big = BigInt(wei);
    const whole = big / 10n ** 18n;
    const frac = big % 10n ** 18n;
    const fracStr = frac.toString().padStart(18, "0").slice(0, 4); // 4 decimals
    return `${whole.toString()}.${fracStr}`;
  } catch {
    return "0.0000";
  }
}

export function sumWei(values: string[]): string {
  return values.reduce((acc, v) => (acc + BigInt(v)), 0n).toString();
}

// --- New: NFT Transfers (ERC-721 & ERC-1155) and derived metrics ---
export type Erc721Transfer = {
  blockNumber: string;
  timeStamp: string;
  hash: string;
  nonce?: string;
  blockHash?: string;
  from: string;
  contractAddress: string;
  to: string;
  tokenID: string;
  tokenName?: string;
  tokenSymbol?: string;
};

export type Erc1155Transfer = {
  blockNumber: string;
  timeStamp: string;
  hash: string;
  from: string;
  contractAddress: string;
  to: string;
  tokenID: string;
  tokenValue: string; // quantity moved
  tokenName?: string;
  tokenSymbol?: string;
};

export async function getErc721Transfers(address: string): Promise<Erc721Transfer[]> {
  const data = await callBlockscout<{ status: string; message: string; result: Erc721Transfer[] }>({
    module: "account",
    action: "tokennfttx",
    address,
    startblock: "0",
    endblock: "99999999",
    sort: "desc",
  });
  return data.result || [];
}

export async function getErc1155Transfers(address: string): Promise<Erc1155Transfer[]> {
  const data = await callBlockscout<{ status: string; message: string; result: Erc1155Transfer[] }>({
    module: "account",
    action: "token1155tx",
    address,
    startblock: "0",
    endblock: "99999999",
    sort: "desc",
  });
  return data.result || [];
}

export function computeNftHoldings(
  owner: string,
  erc721: Erc721Transfer[],
  erc1155: Erc1155Transfer[]
): {
  erc721Count: number; // number of ERC-721 tokens currently owned
  erc1155TokenPositions: number; // number of ERC-1155 token positions (contract+tokenId) with balance > 0
  erc1155TotalQuantity: string; // sum of quantities across all ERC-1155 positions
  collections: number; // unique collections held across 721 + 1155
} {
  const addr = owner.toLowerCase();

  // ERC-721 ownership set by (contract, tokenId)
  const erc721Owned = new Set<string>();
  for (const t of [...erc721].reverse()) {
    const key = `${t.contractAddress.toLowerCase()}:${t.tokenID}`;
    if (t.to?.toLowerCase() === addr) erc721Owned.add(key);
    if (t.from?.toLowerCase() === addr) erc721Owned.delete(key);
  }

  // ERC-1155 balances by (contract, tokenId)
  const erc1155Balances = new Map<string, bigint>();
  for (const t of [...erc1155].reverse()) {
    const key = `${t.contractAddress.toLowerCase()}:${t.tokenID}`;
    let cur = erc1155Balances.get(key) || 0n;
    const qty = (() => { try { return BigInt(t.tokenValue || "0"); } catch { return 0n; } })();
    if (t.to?.toLowerCase() === addr) cur += qty;
    if (t.from?.toLowerCase() === addr) cur -= qty;
    erc1155Balances.set(key, cur);
  }

  const erc1155Positive = [...erc1155Balances.values()].filter((v) => v > 0n);
  const erc1155TokenPositions = [...erc1155Balances.entries()].filter(([, v]) => v > 0n).length;
  const erc1155TotalQuantity = erc1155Positive.reduce((a, b) => a + b, 0n).toString();

  // Unique collections
  const collectionsSet = new Set<string>();
  for (const key of erc721Owned) collectionsSet.add(key.split(":")[0]);
  for (const [key, val] of erc1155Balances) if (val > 0n) collectionsSet.add(key.split(":")[0]);

  return {
    erc721Count: erc721Owned.size,
    erc1155TokenPositions,
    erc1155TotalQuantity,
    collections: collectionsSet.size,
  };
}

// --- New: Contracts deployed and Bridge activity heuristics ---
const BASE_BRIDGE_ADDRESSES = new Set<string>([
  // OP Stack L2StandardBridge (canonical)
  "0x4200000000000000000000000000000000000010",
]);

export function countContractsDeployedFromTxs(owner: string, txs: Tx[]): number {
  const addr = owner.toLowerCase();
  return txs.filter((t) => t.from?.toLowerCase() === addr && t.contractAddress && t.contractAddress !== "").length;
}

export function countBridgeTxsFromTxs(owner: string, txs: Tx[]): number {
  const addr = owner.toLowerCase();
  return txs.filter((t) => {
    const to = t.to?.toLowerCase() || "";
    const from = t.from?.toLowerCase() || "";
    const isBridge = BASE_BRIDGE_ADDRESSES.has(to);
    return isBridge && (from === addr || to === addr);
  }).length;
}