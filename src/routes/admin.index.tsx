import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { products, stats, users } from "@/lib/mock-data";
import { Boxes, DollarSign, AlertTriangle, Users as UsersIcon } from "lucide-react";

export const Route = createFileRoute("/admin/")({
  component: Dashboard,
});

const fmt = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);

function Dashboard() {
  const cards = [
    { label: "Total Products", value: stats.totalProducts, icon: Boxes, accent: "text-primary" },
    { label: "Inventory Value", value: fmt(stats.inventoryValue), icon: DollarSign, accent: "text-emerald-600" },
    { label: "Low / Out of Stock", value: `${stats.lowStock} / ${stats.outOfStock}`, icon: AlertTriangle, accent: "text-amber-600" },
    { label: "Active Users", value: stats.activeUsers, icon: UsersIcon, accent: "text-sky-600" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-sm text-muted-foreground">Overview of your inventory and team.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <Card key={c.label}>
            <CardContent className="flex items-center justify-between p-5">
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                  {c.label}
                </p>
                <p className="mt-1 text-2xl font-semibold">{c.value}</p>
              </div>
              <div className={`rounded-lg bg-muted p-2.5 ${c.accent}`}>
                <c.icon className="h-5 w-5" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Recent Inventory</CardTitle>
          </CardHeader>
          <CardContent className="divide-y">
            {products.slice(0, 5).map((p) => (
              <div key={p.id} className="flex items-center gap-3 py-3">
                <img src={p.image} alt={p.name} className="h-10 w-10 rounded-md object-cover" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{p.name}</p>
                  <p className="text-xs text-muted-foreground">{p.sku} · {p.category}</p>
                </div>
                <p className="text-sm tabular-nums">{fmt(p.price)}</p>
                <Badge
                  variant={p.status === "active" ? "secondary" : "outline"}
                  className={
                    p.status === "out"
                      ? "border-destructive/40 text-destructive"
                      : p.status === "low"
                      ? "border-amber-500/40 text-amber-600"
                      : ""
                  }
                >
                  {p.stock} in stock
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Recent Sign-ins</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {users.slice(0, 5).map((u) => (
              <div key={u.id} className="flex items-center gap-3">
                <img src={u.avatar} alt={u.name} className="h-9 w-9 rounded-full" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{u.name}</p>
                  <p className="text-xs text-muted-foreground truncate">{u.email}</p>
                </div>
                <span className="text-xs text-muted-foreground">{u.lastSignIn}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
