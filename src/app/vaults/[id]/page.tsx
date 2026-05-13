"use client";

import { useParams } from "next/navigation";
import { MOCK_VAULTS } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Shield, Wallet, ArrowUpRight, ArrowDownRight, History, Info, PieChart } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function VaultDetailPage() {
  const params = useParams();
  const vault = MOCK_VAULTS.find(v => v.id === params.id) || MOCK_VAULTS[0];

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h2 className="text-3xl font-bold tracking-tight">{vault.name}</h2>
            <Badge variant={vault.status === "Active" ? "success" : "warning"}>
              {vault.status}
            </Badge>
          </div>
          <p className="text-muted-foreground font-mono text-xs">
            Vault ID: {vault.id}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline">
            <ArrowDownRight className="mr-2 h-4 w-4" /> Withdraw
          </Button>
          <Button>
            <ArrowUpRight className="mr-2 h-4 w-4" /> Deposit
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">TVL</CardTitle>
            <Wallet className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${vault.tvl.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Estimated APR</CardTitle>
            <PieChart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-500">{vault.apr}%</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Management Fee</CardTitle>
            <Info className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{vault.managementFeeBps / 100}%</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Shares</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{vault.totalShares.toLocaleString()}</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Left Column - Allocations & Assets */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Asset Allocation</CardTitle>
              <CardDescription>Current target weights for the basket strategy.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Asset</TableHead>
                    <TableHead>Target Weight</TableHead>
                    <TableHead className="text-right">Balance</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {vault.allocations.map((alloc) => (
                    <TableRow key={alloc.asset}>
                      <TableCell className="font-medium">{alloc.asset}</TableCell>
                      <TableCell>{alloc.targetBps / 100}%</TableCell>
                      <TableCell className="text-right">${alloc.balance.toLocaleString()}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Tabs defaultValue="history">
            <TabsList>
              <TabsTrigger value="history">Activity History</TabsTrigger>
              <TabsTrigger value="details">Strategy Details</TabsTrigger>
            </TabsList>
            <TabsContent value="history">
              <Card>
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    {vault.history.length > 0 ? vault.history.map((item, i) => (
                      <div key={i} className="flex items-start gap-4 border-b pb-4 last:border-0 last:pb-0">
                        <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center mt-0.5">
                          <History className="h-4 w-4 text-muted-foreground" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <p className="text-sm font-medium">{item.type}</p>
                            <span className="text-xs text-muted-foreground">{item.date}</span>
                          </div>
                          <p className="text-sm text-muted-foreground">{item.description}</p>
                        </div>
                      </div>
                    )) : (
                      <p className="text-sm text-muted-foreground text-center py-4">No recent activity.</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="details">
              <Card>
                <CardContent className="pt-6 space-y-4">
                  <div>
                    <h4 className="text-sm font-semibold mb-1">Manager</h4>
                    <p className="text-xs font-mono text-muted-foreground break-all">{vault.manager}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold mb-1">Rebalance Authority</h4>
                    <p className="text-xs font-mono text-muted-foreground break-all">{vault.rebalanceAuthority}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold mb-1">Metadata Hash</h4>
                    <p className="text-xs font-mono text-muted-foreground break-all">{vault.metadataHash}</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Right Column - Actions Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Management Actions</CardTitle>
              <CardDescription>Administrative controls for the vault manager.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button className="w-full justify-start" variant="outline" size="sm">
                Update Metadata
              </Button>
              <Button className="w-full justify-start" variant="outline" size="sm">
                Update Allocations
              </Button>
              <Button className="w-full justify-start" variant="outline" size="sm">
                Pause Deposits
              </Button>
              <Button className="w-full justify-start" variant="outline" size="sm">
                Claim Fees
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-primary/5 border-primary/20">
            <CardHeader>
              <CardTitle className="text-primary">Your Position</CardTitle>
              <CardDescription>You own 5% of this vault.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">50,000 SHARES</div>
              <p className="text-sm text-muted-foreground mt-1">Value: ~$27,000.00</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
