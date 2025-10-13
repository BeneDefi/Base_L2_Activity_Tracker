"use client";

import { useEffect, useMemo, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { getEthBalance, getNormalTxs, formatEthFromWei, sumWei, Tx, getErc721Transfers, getErc1155Transfers, computeNftHoldings, countContractsDeployedFromTxs, countBridgeTxsFromTxs, Erc721Transfer, Erc1155Transfer } from "@/lib/baseApi";

export type DashboardProps = {
  address?: string;
};

export default function Dashboard({ address }: DashboardProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");
  const [balanceWei, setBalanceWei] = useState<string>("0");
  const [txs, setTxs] = useState<Tx[]>([]);
  const [erc721, setErc721] = useState<Erc721Transfer[]>([]);
  const [erc1155, setErc1155] = useState<Erc1155Transfer[]>([]);
  const [nftOpen, setNftOpen] = useState(false);

  useEffect(() => {
    const load = async () => {
      if (!address) return;
      setLoading(true);
      setError("");
      try {
        const [bal, txlist, nft721, nft1155] = await Promise.all([
          getEthBalance(address),
          getNormalTxs(address),
          getErc721Transfers(address),
          getErc1155Transfers(address),
        ]);
        setBalanceWei(bal);
        setTxs(txlist || []);
        setErc721(nft721 || []);
        setErc1155(nft1155 || []);
      } catch (e: any) {
        setError(e?.message || "Failed to load activity");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [address]);

  const metrics = useMemo(() => {
    const sent = txs.filter((t) => t.from?.toLowerCase() === address?.toLowerCase()).length;
    const received = txs.filter((t) => t.to?.toLowerCase() === address?.toLowerCase()).length;
    const total = txs.length;
    const lastTs = txs[0]?.timeStamp ? new Date(Number(txs[0].timeStamp) * 1000) : undefined;
    const gasUsedTotalWei = sumWei(txs.map((t) => {
      try { return (BigInt(t.gasPrice) * BigInt(t.gasUsed)).toString(); } catch { return "0"; }
    }));
    return { sent, received, total, lastTs, gasUsedTotalWei };
  }, [txs, address]);

  // New derived metrics: NFTs, contracts deployed, bridge activity
  const nft = useMemo(() => {
    if (!address) return { erc721Count: 0, erc1155TokenPositions: 0, erc1155TotalQuantity: "0", collections: 0 };
    return computeNftHoldings(address, erc721, erc1155);
  }, [address, erc721, erc1155]);

  const contractsDeployed = useMemo(() => (address ? countContractsDeployedFromTxs(address, txs) : 0), [address, txs]);
  const bridgeTxs = useMemo(() => (address ? countBridgeTxsFromTxs(address, txs) : 0), [address, txs]);

  // Speculative airdrop estimate (heuristic)
  const speculativeAirdropBASE = useMemo(() => {
    if (!address || !metrics) return 0;
    const gasEth = Number(formatEthFromWei(metrics.gasUsedTotalWei || "0"));
    const txFactor = Math.sqrt(Math.max(0, metrics.total)); // diminishing returns
    const gasFactor = Math.log1p(gasEth * 100); // scale gas a bit, keep bounded
    const now = Date.now();
    const last = metrics.lastTs?.getTime();
    const monthsSince = last ? (now - last) / (1000 * 60 * 60 * 24 * 30) : Infinity;
    const recencyBoost = Math.max(0, 1 - (monthsSince / 6)); // 1 if within 0 months, 0 if >6 months

    // Weighted score to 0..~10 range
    const score = 0.55 * txFactor + 0.35 * gasFactor + 1.5 * recencyBoost;

    // Map score to BASE allocation band, cap 0..100 BASE
    const estimate = Math.min(100, score * 5);
    // Guard for NaN/Infinity
    return Number.isFinite(estimate) ? estimate : 0;
  }, [address, metrics]);

  // NFT collections drill-down data
  const nftCollections = useMemo(() => {
    if (!address) return [] as { contract: string; name?: string; symbol?: string; erc721Owned: number; erc1155Positions: number; erc1155Qty: string }[];
    const addr = address.toLowerCase();

    // Compute current 721 ownership per contract
    const owned721 = new Map<string, Set<string>>(); // contract -> set(tokenId)
    for (const t of [...erc721].reverse()) {
      const c = t.contractAddress.toLowerCase();
      const set = owned721.get(c) || new Set<string>();
      if (t.to?.toLowerCase() === addr) set.add(t.tokenID);
      if (t.from?.toLowerCase() === addr) set.delete(t.tokenID);
      owned721.set(c, set);
    }

    // Compute current 1155 balances per (contract, tokenId)
    const bal1155 = new Map<string, bigint>(); // contract:tokenId -> qty
    const nameByContract = new Map<string, { name?: string; symbol?: string }>();
    for (const t of [...erc1155].reverse()) {
      const c = t.contractAddress.toLowerCase();
      const key = `${c}:${t.tokenID}`;
      const qty = (() => { try { return BigInt(t.tokenValue || "0"); } catch { return 0n; } })();
      let cur = bal1155.get(key) || 0n;
      if (t.to?.toLowerCase() === addr) cur += qty;
      if (t.from?.toLowerCase() === addr) cur -= qty;
      bal1155.set(key, cur);
      if (!nameByContract.has(c)) nameByContract.set(c, { name: t.tokenName, symbol: t.tokenSymbol });
    }

    // Also capture names from 721 if missing
    for (const t of erc721) {
      const c = t.contractAddress.toLowerCase();
      if (!nameByContract.has(c)) nameByContract.set(c, { name: t.tokenName, symbol: t.tokenSymbol });
    }

    const contracts = new Set<string>([
      ...owned721.keys(),
      ...[...bal1155.keys()].map((k) => k.split(":")[0]),
    ]);

    const rows = [...contracts].map((c) => {
      const owned = owned721.get(c);
      const erc721Owned = owned ? owned.size : 0;
      let positions = 0;
      let qtySum = 0n;
      for (const [key, q] of bal1155) {
        const [cc] = key.split(":");
        if (cc !== c) continue;
        if (q > 0n) {
          positions += 1;
          qtySum += q;
        }
      }
      const meta = nameByContract.get(c);
      return { contract: c, name: meta?.name, symbol: meta?.symbol, erc721Owned, erc1155Positions: positions, erc1155Qty: qtySum.toString() };
    });

    // Sort by combined holdings desc
    return rows
      .filter((r) => r.erc721Owned > 0 || r.erc1155Positions > 0)
      .sort((a, b) => (b.erc721Owned + b.erc1155Positions) - (a.erc721Owned + a.erc1155Positions));
  }, [address, erc721, erc1155]);

  const recentNftTransfers = useMemo(() => {
    const merged: Array<{
      ts: number; hash: string; contract: string; tokenId: string; qty?: string; dir: "in" | "out"; kind: "ERC721" | "ERC1155"; name?: string; symbol?: string;
    }> = [];
    const addr = address?.toLowerCase();
    for (const t of erc721) {
      merged.push({
        ts: Number(t.timeStamp) || 0,
        hash: t.hash,
        contract: t.contractAddress,
        tokenId: t.tokenID,
        dir: t.to?.toLowerCase() === addr ? "in" : "out",
        kind: "ERC721",
        name: t.tokenName,
        symbol: t.tokenSymbol,
      });
    }
    for (const t of erc1155) {
      merged.push({
        ts: Number(t.timeStamp) || 0,
        hash: t.hash,
        contract: t.contractAddress,
        tokenId: t.tokenID,
        qty: t.tokenValue,
        dir: t.to?.toLowerCase() === addr ? "in" : "out",
        kind: "ERC1155",
        name: t.tokenName,
        symbol: t.tokenSymbol,
      });
    }
    return merged.sort((a, b) => b.ts - a.ts).slice(0, 10);
  }, [address, erc721, erc1155]);

  const cards = [
    { label: "Balance", value: `${formatEthFromWei(balanceWei)} ETH`, sub: "Base L2" },
    { label: "Sent", value: metrics.sent.toString(), sub: "Transactions sent" },
    { label: "Received", value: metrics.received.toString(), sub: "Transactions received" },
    { label: "Total", value: metrics.total.toString(), sub: "All transactions" },
    { label: "Gas Used (est)", value: `${formatEthFromWei(metrics.gasUsedTotalWei)} ETH`, sub: "gasPrice * gasUsed sum" },
    { label: "Last Activity", value: metrics.lastTs ? metrics.lastTs.toLocaleString() : "—", sub: "Most recent tx" },
    // New metrics
    { label: "NFTs (ERC-721)", value: nft.erc721Count.toString(), sub: "Unique tokens held" },
    { label: "NFT Positions (1155)", value: nft.erc1155TokenPositions.toString(), sub: `Total qty ${nft.erc1155TotalQuantity}` },
    { label: "Collections Held", value: nft.collections.toString(), sub: "Across 721 & 1155" },
    { label: "Contracts Deployed", value: contractsDeployed.toString(), sub: "Created by this wallet" },
    { label: "Bridge Activity", value: bridgeTxs.toString(), sub: "Canonical bridge heuristic" },
    // Speculative airdrop card
    { label: "Speculative Airdrop", value: `~${speculativeAirdropBASE.toFixed(2)} BASE`, sub: "Heuristic estimate — not financial advice" },
  ];

  return (
    <section id="dashboard" className="w-full">
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="text-lg sm:text-xl">On-chain Activity</CardTitle>
          <CardDescription className="text-sm break-words">
            Base L2 on-chain metrics for {address ? <span className="font-mono text-xs sm:text-sm">{address}</span> : "address not set"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {!address ? (
            <div className="text-sm text-muted-foreground">Connect or enter an address to load activity.</div>
          ) : loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {Array.from({ length: cards.length }).map((_, i) => (
                <Skeleton key={i} className="h-24 w-full rounded-lg" />
              ))}
            </div>
          ) : error ? (
            <div className="text-sm text-destructive break-words">{error}</div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {cards.map((c) => (
                  <div key={c.label} className="p-3 sm:p-4 border rounded-lg bg-card">
                    <div className="text-[10px] sm:text-xs text-muted-foreground">{c.sub}</div>
                    <div className="text-lg sm:text-xl font-semibold break-words">{c.value}</div>
                    <Separator className="my-2" />
                    <div className="text-xs sm:text-sm">{c.label}</div>
                  </div>
                ))}
              </div>

              {/* NFT Drill-down */}
              <div className="border rounded-lg overflow-hidden">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3 gap-2">
                  <div>
                    <div className="text-sm font-medium">NFT Drill-down</div>
                    <div className="text-xs text-muted-foreground">Collections held and recent transfers</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setNftOpen((v) => !v)}
                    className="inline-flex items-center gap-2 text-sm px-3 py-1.5 rounded-md border hover:bg-accent w-full sm:w-auto justify-center"
                  >
                    {nftOpen ? "Hide" : "Show"}
                  </button>
                </div>
                {nftOpen && (
                  <div className="p-3 border-t grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {/* Collections List */}
                    <div className="min-w-0">
                      <div className="text-sm font-medium mb-2">Collections ({nftCollections.length})</div>
                      <div className="space-y-2">
                        {nftCollections.length === 0 ? (
                          <div className="text-xs text-muted-foreground">No NFT holdings detected.</div>
                        ) : (
                          nftCollections.map((c) => (
                            <div key={c.contract} className="p-3 rounded-md border min-w-0">
                              <div className="flex flex-col sm:flex-row items-start justify-between gap-2">
                                <div className="min-w-0 flex-1">
                                  <div className="text-sm font-medium break-words">
                                    {c.name || "Unknown"} {c.symbol ? <span className="text-muted-foreground">({c.symbol})</span> : null}
                                  </div>
                                  <a
                                    href={`https://base.blockscout.com/address/${c.contract}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-xs text-muted-foreground hover:underline break-all"
                                  >
                                    {c.contract}
                                  </a>
                                </div>
                                <div className="text-right text-xs flex-shrink-0">
                                  <div>ERC-721: {c.erc721Owned}</div>
                                  <div>ERC-1155: {c.erc1155Positions} pos, qty {c.erc1155Qty}</div>
                                </div>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </div>

                    {/* Recent Transfers */}
                    <div className="min-w-0">
                      <div className="text-sm font-medium mb-2">Recent Transfers</div>
                      <div className="overflow-x-auto -mx-3 px-3">
                        <table className="w-full text-xs min-w-[600px]">
                          <thead className="text-muted-foreground">
                            <tr className="text-left">
                              <th className="py-2 pr-3">Time</th>
                              <th className="py-2 pr-3">Type</th>
                              <th className="py-2 pr-3">Direction</th>
                              <th className="py-2 pr-3">Contract</th>
                              <th className="py-2 pr-3">Token ID</th>
                              <th className="py-2 pr-3">Qty</th>
                              <th className="py-2 pr-3">Tx</th>
                            </tr>
                          </thead>
                          <tbody>
                            {recentNftTransfers.length === 0 ? (
                              <tr>
                                <td colSpan={7} className="py-3 text-muted-foreground">No transfers found.</td>
                              </tr>
                            ) : (
                              recentNftTransfers.map((t) => (
                                <tr key={`${t.hash}-${t.contract}-${t.tokenId}`} className="border-t">
                                  <td className="py-2 pr-3 whitespace-nowrap">{t.ts ? new Date(t.ts * 1000).toLocaleString() : "—"}</td>
                                  <td className="py-2 pr-3">{t.kind}</td>
                                  <td className="py-2 pr-3">{t.dir}</td>
                                  <td className="py-2 pr-3">
                                    <a href={`https://base.blockscout.com/address/${t.contract}`} target="_blank" rel="noreferrer" className="hover:underline break-all">
                                      {t.contract}
                                    </a>
                                  </td>
                                  <td className="py-2 pr-3 break-all">{t.tokenId}</td>
                                  <td className="py-2 pr-3">{t.qty ?? "1"}</td>
                                  <td className="py-2 pr-3">
                                    <a href={`https://base.blockscout.com/tx/${t.hash}`} target="_blank" rel="noreferrer" className="hover:underline whitespace-nowrap">
                                      {t.hash.slice(0, 6)}…{t.hash.slice(-4)}
                                    </a>
                                  </td>
                                </tr>
                              ))
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </section>
  );
}