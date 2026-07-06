"use client";

import { usePositions } from "@/hooks/use-positions";
import { useWallet } from "@/hooks/use-wallet";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, Wallet, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

export default function PositionsPage() {
  const { isConnected, connect } = useWallet();
  const { data: positions, isLoading } = usePositions();

  if (!isConnected) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] space-y-4">
        <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center">
          <Wallet className="h-8 w-8 text-muted-foreground" />
        </div>
        <div className="text-center space-y-2">
          <h3 className="text-xl font-semibold">Wallet Not Connected</h3>
          <p className="text-muted-foreground">Please connect your wallet to view your vault positions.</p>
        </div>
        <Button onClick={connect}>Connect Wallet</Button>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-bold tracking-tight">Your Positions</h2>
        <p className="text-muted-foreground">Manage your participation across Spectral vaults.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {positions && positions.length > 0 ? (
          positions.map((pos) => (
            <Card key={pos.vaultId}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Blue-Chip Basket</CardTitle>
                  <Badge variant="outline">{pos.percentage}% Ownership</Badge>
                </div>
                <CardDescription className="font-mono text-xs">{pos.vaultId}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground uppercase">Shares</p>
                      <p className="text-xl font-bold">{pos.shares.toLocaleString()}</p>
                    </div>
                    <div className="space-y-1 text-right">
                      <p className="text-xs text-muted-foreground uppercase">Est. Value</p>
                      <p className="text-xl font-bold text-green-500">${pos.value.toLocaleString()}</p>
                    </div>
                  </div>
                  <Button className="w-full" variant="secondary" asChild>
                    <Link href={`/vaults/${pos.vaultId}`}>
                      Manage Position <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <Card className="col-span-full border-dashed">
            <CardContent className="flex flex-col items-center justify-center py-12 space-y-4">
              <p className="text-muted-foreground">You don't have any active positions.</p>
              <Button asChild variant="outline">
                <Link href="/vaults">Browse Vaults</Link>
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
