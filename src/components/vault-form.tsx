"use client";

import { useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Trash2, Shield, Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";

/**
 * Validation schema for a single asset allocation.
 * 
 * Each asset in the basket must have a valid Stellar contract address
 * and a non-zero target weight.
 */
const allocationSchema = z.object({
  /** 
   * The 56-character Stellar public key or contract ID.
   * Example: CAS3J7GYCC...
   */
  asset: z.string().min(56, "Invalid Stellar address").max(56),
  /** 
   * The target weight in basis points.
   * 100 bps = 1%. 10,000 bps = 100%.
   */
  targetBps: z.number().min(1, "Weight must be positive").max(10000),
});

/**
 * Validation schema for the complete vault creation form.
 * 
 * Enforces strict types and constraints for all vault parameters to 
 * ensure the resulting contract call succeeds on-chain.
 */
const vaultSchema = z.object({
  /** Human-readable name for the vault (e.g., "Spectral Tech Index"). */
  name: z.string().min(3, "Name must be at least 3 characters"),
  /** URL pointing to off-chain strategy documentation or metadata JSON. */
  metadataUrl: z.string().url("Invalid metadata URL"),
  /** Address that will have administrative permissions (Status, Fees). */
  manager: z.string().min(56, "Invalid manager address").max(56),
  /** Address that can perform rebalancing actions (Allocation updates). */
  rebalanceAuthority: z.string().min(56, "Invalid authority address").max(56),
  /** The primary asset used for internal valuation of vault shares. */
  baseAsset: z.string().min(56, "Invalid base asset address").max(56),
  /** Annual management fee in basis points (capped at 5%). */
  managementFeeBps: z.number().min(0).max(500),
  /** Initial basket composition and target weights (must sum to 10k). */
  allocations: z.array(allocationSchema).min(1, "At least one asset is required"),
});

type VaultFormValues = z.infer<typeof vaultSchema>;

/**
 * A comprehensive form component for creating new Spectra asset basket vaults.
 * 
 * Features:
 * - Real-time validation using Zod and React Hook Form.
 * - Dynamic addition/removal of asset allocations.
 * - Automated basis point summation and validation.
 * - Responsive layout using Tailwind CSS and Radix UI.
 * 
 * @returns A JSX element representing the vault creation interface.
 */
export function VaultForm() {
  const [allocations, setAllocations] = useState<z.infer<typeof allocationSchema>[]>([
    { asset: "", targetBps: 10000 },
  ]);

  const { register, handleSubmit, formState: { errors } } = useForm<VaultFormValues>({
    resolver: zodResolver(vaultSchema),
    defaultValues: {
      managementFeeBps: 100,
      allocations: [{ asset: "", targetBps: 10000 }],
    }
  });

  /**
   * Calculates the current total sum of basis points across all allocations.
   * This value is used to provide visual feedback to the user.
   */
  const totalBps = allocations.reduce((sum, a) => sum + a.targetBps, 0);

  /**
   * Adds a new empty asset allocation field to the form.
   * This allows strategy creators to build multi-asset baskets.
   */
  const addAllocation = () => {
    setAllocations([...allocations, { asset: "", targetBps: 0 }]);
  };

  /**
   * Removes an asset allocation field at the specified index.
   * 
   * @param index - The index of the allocation to remove from the state array.
   */
  const removeAllocation = (index: number) => {
    setAllocations(allocations.filter((_, i) => i !== index));
  };

  /**
   * Handles form submission and performs final validation.
   * 
   * If validation passes, this would typically interact with the Spectral SDK
   * to build a `create_vault` transaction for the user to sign.
   * 
   * @param data - The validated form data matching `VaultFormValues`.
   */
  const onSubmit = (data: VaultFormValues) => {
    if (totalBps !== 10000) {
      alert("Total allocation must be exactly 10,000 basis points (100%)");
      return;
    }
    console.log("Form data:", data);
    alert("Vault creation transaction built! (Conceptual)");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 max-w-4xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-primary" />
            General Configuration
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Vault Name</Label>
              <Input id="name" placeholder="e.g. Blue-Chip Index" {...register("name")} />
              {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="managementFeeBps">Management Fee (bps)</Label>
              <Input id="managementFeeBps" type="number" placeholder="100" {...register("managementFeeBps", { valueAsNumber: true })} />
              {errors.managementFeeBps && <p className="text-xs text-destructive">{errors.managementFeeBps.message}</p>}
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="metadataUrl">Metadata URL (Strategy Description)</Label>
            <Input id="metadataUrl" placeholder="https://ipfs.io/ipfs/..." {...register("metadataUrl")} />
            {errors.metadataUrl && <p className="text-xs text-destructive">{errors.metadataUrl.message}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="manager">Vault Manager Address</Label>
            <Input id="manager" placeholder="G..." {...register("manager")} />
            {errors.manager && <p className="text-xs text-destructive">{errors.manager.message}</p>}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-primary" />
            Asset Allocation
          </CardTitle>
          <Button type="button" variant="outline" size="sm" onClick={addAllocation}>
            <Plus className="h-4 w-4 mr-2" /> Add Asset
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-4">
            {allocations.map((alloc, index) => (
              <div key={index} className="flex gap-4 items-end border-b pb-4 last:border-0 last:pb-0">
                <div className="flex-1 space-y-2">
                  <Label>Asset Address</Label>
                  <Input 
                    placeholder="G..." 
                    value={alloc.asset}
                    onChange={(e) => {
                      const newAllocations = [...allocations];
                      newAllocations[index].asset = e.target.value;
                      setAllocations(newAllocations);
                    }}
                  />
                </div>
                <div className="w-32 space-y-2">
                  <Label>Target (bps)</Label>
                  <Input 
                    type="number" 
                    placeholder="bps"
                    value={alloc.targetBps}
                    onChange={(e) => {
                      const newAllocations = [...allocations];
                      newAllocations[index].targetBps = Number(e.target.value);
                      setAllocations(newAllocations);
                    }}
                  />
                </div>
                <Button 
                  type="button" 
                  variant="ghost" 
                  size="icon" 
                  className="text-destructive"
                  onClick={() => removeAllocation(index)}
                  disabled={allocations.length === 1}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
        <CardFooter className="flex justify-between items-center bg-muted/50 py-3">
          <div className="flex items-center gap-2 text-sm">
            <Info className="h-4 w-4 text-muted-foreground" />
            <span className={totalBps === 10000 ? "text-green-500" : "text-destructive"}>
              Total Allocation: {totalBps.toLocaleString()} / 10,000 bps
            </span>
          </div>
          {totalBps === 10000 && <Badge variant="success">Balanced</Badge>}
        </CardFooter>
      </Card>

      <div className="flex justify-end gap-4">
        <Button type="button" variant="outline">Cancel</Button>
        <Button type="submit">Create Vault Transaction</Button>
      </div>
    </form>
  );
}

// Add missing Lucide icon import manually if needed, but BarChart3 was used
import { BarChart3 } from "lucide-react";
