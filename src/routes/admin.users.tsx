import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MoreHorizontal, Search, UserPlus } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useState } from "react";
import { users as seed, type AppUser } from "@/lib/mock-data";

export const Route = createFileRoute("/admin/users")({
  component: UsersPage,
});

function StatusBadge({ s }: { s: AppUser["status"] }) {
  if (s === "disabled") return <Badge variant="outline" className="border-destructive/40 text-destructive">Disabled</Badge>;
  if (s === "invited") return <Badge variant="outline" className="border-amber-500/40 text-amber-600">Invited</Badge>;
  return <Badge variant="secondary">Active</Badge>;
}

function RoleBadge({ r }: { r: AppUser["role"] }) {
  const map = {
    admin: "bg-primary/10 text-primary",
    manager: "bg-sky-500/10 text-sky-600",
    staff: "bg-muted text-muted-foreground",
  } as const;
  return <span className={`rounded px-2 py-0.5 text-xs font-medium capitalize ${map[r]}`}>{r}</span>;
}

function UsersPage() {
  const [q, setQ] = useState("");
  const filtered = seed.filter(
    (u) => u.name.toLowerCase().includes(q.toLowerCase()) || u.email.toLowerCase().includes(q.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Users</h1>
          <p className="text-sm text-muted-foreground">Signed-in user accounts and access roles.</p>
        </div>
        <Button size="sm">
          <UserPlus className="h-4 w-4 mr-2" /> Invite user
        </Button>
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="relative mb-4 max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search users"
              className="pl-9 h-9"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </div>
          <div className="rounded-md border overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Last sign-in</TableHead>
                  <TableHead className="w-12" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((u) => (
                  <TableRow key={u.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <img src={u.avatar} alt={u.name} className="h-9 w-9 rounded-full" />
                        <div>
                          <p className="text-sm font-medium">{u.name}</p>
                          <p className="text-xs text-muted-foreground">{u.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell><RoleBadge r={u.role} /></TableCell>
                    <TableCell><StatusBadge s={u.status} /></TableCell>
                    <TableCell className="text-sm text-muted-foreground">{u.lastSignIn}</TableCell>
                    <TableCell>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
