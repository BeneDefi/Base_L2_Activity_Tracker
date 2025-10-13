"use client";

import { useEffect, useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

const BASE_CHAIN_ID_DEC = 8453;
const BASE_CHAIN_ID_HEX = "0x2105"; // Base mainnet

declare global {
  interface Window {
    ethereum?: any;
  }
}

export type WalletConnectProps = {
  onAddressChange(address: string): void;
};

export default function WalletConnect({ onAddressChange }: WalletConnectProps) {
  const [account, setAccount] = useState<string>("");
  const [inputAddr, setInputAddr] = useState<string>("");
  const [chainId, setChainId] = useState<string>("");
  const [status, setStatus] = useState<string>("");

  const isBase = useMemo(() => chainId?.toLowerCase() === BASE_CHAIN_ID_HEX, [chainId]);

  useEffect(() => {
    if (!window.ethereum) return;
    window.ethereum.request({ method: "eth_chainId" }).then((cid: string) => setChainId(cid)).catch(() => {});

    const handleChainChanged = (cid: string) => {
      setChainId(cid);
    };
    const handleAccountsChanged = (accs: string[]) => {
      const acc = accs?.[0] || "";
      setAccount(acc);
      if (acc) onAddressChange(acc);
    };

    window.ethereum.on?.("chainChanged", handleChainChanged);
    window.ethereum.on?.("accountsChanged", handleAccountsChanged);
    return () => {
      window.ethereum?.removeListener?.("chainChanged", handleChainChanged);
      window.ethereum?.removeListener?.("accountsChanged", handleAccountsChanged);
    };
  }, [onAddressChange]);

  const connect = async () => {
    if (!window.ethereum) {
      setStatus("No wallet found. Install MetaMask or a compatible wallet.");
      return;
    }
    try {
      const accs: string[] = await window.ethereum.request({ method: "eth_requestAccounts" });
      const acc = accs?.[0] || "";
      setAccount(acc);
      onAddressChange(acc);
      setStatus("");
    } catch (e: any) {
      setStatus(e?.message || "Failed to connect");
    }
  };

  const switchToBase = async () => {
    if (!window.ethereum) return;
    try {
      await window.ethereum.request({ method: "wallet_switchEthereumChain", params: [{ chainId: BASE_CHAIN_ID_HEX }] });
    } catch (switchError: any) {
      if (switchError?.code === 4902) {
        try {
          await window.ethereum.request({
            method: "wallet_addEthereumChain",
            params: [
              {
                chainId: BASE_CHAIN_ID_HEX,
                chainName: "Base",
                nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
                rpcUrls: ["https://mainnet.base.org"],
                blockExplorerUrls: ["https://base.blockscout.com"],
              },
            ],
          });
        } catch {}
      }
    }
  };

  const submitManual = () => {
    if (!inputAddr) return;
    onAddressChange(inputAddr.trim());
  };

  return (
    <Card id="connect" className="w-full">
      <CardHeader>
        <CardTitle className="text-lg sm:text-xl">Connect Wallet or Enter Address</CardTitle>
        <CardDescription className="text-sm">
          Connect a wallet on Base or paste any Base L2 address to view activity metrics.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 items-stretch">
          <Button onClick={connect} variant="default" className="w-full sm:w-auto text-sm">{account ? "Connected" : "Connect Wallet"}</Button>
          <Button onClick={switchToBase} variant={isBase ? "secondary" : "outline"} className="w-full sm:w-auto text-sm">{isBase ? "On Base" : "Switch to Base"}</Button>
          <div className="flex items-center gap-2 sm:ml-auto justify-center sm:justify-start">
            <Badge variant={isBase ? "default" : "secondary"} className="text-xs">{isBase ? "Base" : chainId ? chainId : "Unknown"}</Badge>
          </div>
        </div>

        <div className="grid gap-2 sm:gap-3">
          <Label htmlFor="addr" className="text-sm">Address</Label>
          <div className="flex gap-2">
            <Input id="addr" placeholder="0x..." value={inputAddr} onChange={(e) => setInputAddr(e.target.value)} className="text-sm" />
            <Button onClick={submitManual} variant="secondary" className="flex-shrink-0 text-sm px-3 sm:px-4">Load</Button>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
          <div className="space-y-1.5">
            <Label className="text-sm">Network</Label>
            <Select defaultValue="base-mainnet" onValueChange={() => { /* Reserved for future expansion */ }}>
              <SelectTrigger className="w-full text-sm">
                <SelectValue placeholder="Select network" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="base-mainnet">Base Mainnet</SelectItem>
                <SelectItem value="base-sepolia">Base Sepolia (not supported yet)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label className="text-sm">Status</Label>
            <div className="text-xs sm:text-sm text-muted-foreground min-h-5 break-words">{status || (account ? `Connected: ${account.slice(0, 6)}...${account.slice(-4)}` : "No wallet connected")}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}