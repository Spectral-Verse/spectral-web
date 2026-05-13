import { VaultForm } from "@/components/vault-form";

export default function CreateVaultPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-bold tracking-tight">Create New Vault</h2>
        <p className="text-muted-foreground">
          Define your asset basket strategy and deploy a transparent, on-chain vault.
        </p>
      </div>
      <VaultForm />
    </div>
  );
}
