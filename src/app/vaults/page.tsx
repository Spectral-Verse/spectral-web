import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield, Plus } from "lucide-react";
import Link from "next/link";

export default function VaultsPage() {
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
        {[
          { name: "Blue-Chip Basket", tvl: "$540K", apr: "12%", status: "Active" },
          { name: "Stable Yield", tvl: "$2.1M", apr: "6.5%", status: "Active" },
          { name: "DeFi Growth", tvl: "$120K", apr: "24%", status: "Paused" },
        ].map((vault) => (
          <Card key={vault.name}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-lg font-bold">{vault.name}</CardTitle>
              <Shield className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="mt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">TVL</span>
                  <span className="font-medium">{vault.tvl}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">APR</span>
                  <span className="font-medium text-green-500">{vault.apr}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Status</span>
                  <span className={vault.status === "Active" ? "text-green-500" : "text-yellow-500"}>
                    {vault.status}
                  </span>
                </div>
              </div>
              <Button className="w-full mt-6" variant="outline" asChild>
                <Link href={`/vaults/${vault.name.toLowerCase().replace(" ", "-")}`}>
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
