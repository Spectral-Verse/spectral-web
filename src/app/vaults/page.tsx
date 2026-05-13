"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield, Plus, Loader2 } from "lucide-react";
import Link from "next/link";
import { useVaults } from "@/hooks/use-vaults";
import { Badge } from "@/components/ui/badge";

export default function VaultsPage() {
  const { data: vaults, isLoading, error } = useVaults();

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-destructive">Failed to load vaults. Please try again later.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">Explore Vaults</h2>
        <Button asChild>
          <Link href="/create">
            <Plus className="mr-2 h-4 w-4" /> Create Vault
          </Link>
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {vaults?.map((vault) => (
          <Card key={vault.id}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-lg font-bold">{vault.name}</CardTitle>
              <Shield className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="mt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">TVL</span>
                  <span className="font-medium">${vault.tvl.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">APR</span>
                  <span className="font-medium text-green-500">{vault.apr}%</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Status</span>
                  <Badge variant={vault.status === "Active" ? "success" : "warning"}>
                    {vault.status}
                  </Badge>
                </div>
              </div>
              <Button className="w-full mt-6" variant="outline" asChild>
                <Link href={`/vaults/${vault.id}`}>
                  View Details
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
