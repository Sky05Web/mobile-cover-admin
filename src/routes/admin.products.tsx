import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Search, Pencil, Trash2, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { products as seed, type Product } from "@/lib/mock-data";

export const Route = createFileRoute("/admin/products")({
  component: ProductsPage,
});

const fmt = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);

function StatusBadge({ s }: { s: Product["status"] }) {
  if (s === "out") return <Badge variant="outline" className="border-destructive/40 text-destructive">Out of stock</Badge>;
  if (s === "low") return <Badge variant="outline" className="border-amber-500/40 text-amber-600">Low</Badge>;
  return <Badge variant="secondary">Active</Badge>;
}

function ProductsPage() {
  const [items, setItems] = useState<Product[]>(seed);
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);

  const filtered = items.filter(
    (p) =>
      p.name.toLowerCase().includes(q.toLowerCase()) ||
      p.sku.toLowerCase().includes(q.toLowerCase()) ||
      p.category.toLowerCase().includes(q.toLowerCase()),
  );

  const addProduct = (p: Product) => setItems((prev) => [p, ...prev]);
  const removeProduct = (id: string) => setItems((prev) => prev.filter((p) => p.id !== id));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Products</h1>
          <p className="text-sm text-muted-foreground">Manage inventory items, prices and stock levels.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Upload className="h-4 w-4 mr-2" /> Import
          </Button>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button size="sm">
                <Plus className="h-4 w-4 mr-2" /> New product
              </Button>
            </DialogTrigger>
            <ProductDialog
              onSave={(p) => {
                addProduct(p);
                setOpen(false);
              }}
            />
          </Dialog>
        </div>
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="relative mb-4 max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by name, SKU, category"
              className="pl-9 h-9"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </div>
          <div className="rounded-md border overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Product</TableHead>
                  <TableHead>SKU</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead className="text-right">Price</TableHead>
                  <TableHead className="text-right">Stock</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Supplier</TableHead>
                  <TableHead className="w-20" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <img src={p.image} alt={p.name} className="h-10 w-10 rounded-md object-cover" />
                        <div>
                          <p className="text-sm font-medium">{p.name}</p>
                          <p className="text-xs text-muted-foreground line-clamp-1">{p.description}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="font-mono text-xs">{p.sku}</TableCell>
                    <TableCell>{p.category}</TableCell>
                    <TableCell className="text-right tabular-nums">{fmt(p.price)}</TableCell>
                    <TableCell className="text-right tabular-nums">{p.stock}</TableCell>
                    <TableCell><StatusBadge s={p.status} /></TableCell>
                    <TableCell className="text-sm text-muted-foreground">{p.supplier}</TableCell>
                    <TableCell>
                      <div className="flex justify-end gap-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Pencil className="h-3.5 w-3.5" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-destructive"
                          onClick={() => removeProduct(p.id)}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
                {filtered.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center py-10 text-sm text-muted-foreground">
                      No products match your search.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function ProductDialog({ onSave }: { onSave: (p: Product) => void }) {
  const [form, setForm] = useState({
    name: "",
    sku: "",
    category: "",
    price: "",
    stock: "",
    supplier: "",
    description: "",
    image: "",
  });

  const handle = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  const submit = () => {
    const stock = Number(form.stock) || 0;
    const product: Product = {
      id: `p${Date.now()}`,
      name: form.name || "Untitled",
      sku: form.sku || `SKU-${Math.floor(Math.random() * 9000) + 1000}`,
      category: form.category || "Uncategorized",
      price: Number(form.price) || 0,
      stock,
      status: stock === 0 ? "out" : stock < 10 ? "low" : "active",
      supplier: form.supplier || "—",
      description: form.description,
      image: form.image || "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=200&h=200&fit=crop",
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    onSave(product);
  };

  return (
    <DialogContent className="max-w-lg">
      <DialogHeader>
        <DialogTitle>New product</DialogTitle>
      </DialogHeader>
      <div className="grid grid-cols-2 gap-3 py-2">
        <div className="col-span-2 space-y-1.5">
          <Label>Image URL</Label>
          <Input placeholder="https://…" value={form.image} onChange={handle("image")} />
        </div>
        <div className="col-span-2 space-y-1.5">
          <Label>Name</Label>
          <Input value={form.name} onChange={handle("name")} />
        </div>
        <div className="space-y-1.5">
          <Label>SKU</Label>
          <Input value={form.sku} onChange={handle("sku")} />
        </div>
        <div className="space-y-1.5">
          <Label>Category</Label>
          <Input value={form.category} onChange={handle("category")} />
        </div>
        <div className="space-y-1.5">
          <Label>Price (USD)</Label>
          <Input type="number" value={form.price} onChange={handle("price")} />
        </div>
        <div className="space-y-1.5">
          <Label>Stock</Label>
          <Input type="number" value={form.stock} onChange={handle("stock")} />
        </div>
        <div className="col-span-2 space-y-1.5">
          <Label>Supplier</Label>
          <Input value={form.supplier} onChange={handle("supplier")} />
        </div>
        <div className="col-span-2 space-y-1.5">
          <Label>Description</Label>
          <Textarea rows={3} value={form.description} onChange={handle("description")} />
        </div>
      </div>
      <DialogFooter>
        <Button onClick={submit}>Save product</Button>
      </DialogFooter>
    </DialogContent>
  );
}
