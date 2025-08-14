import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import {
  Package,
  Users,
  Truck,
  Building2,
  ArrowUpRight,
  Lightbulb,
} from 'lucide-react';
import { products, clients, suppliers, branches } from '@/lib/data';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

export default function DashboardPage() {
  const stats = [
    {
      title: 'Total Products',
      value: products.length,
      icon: Package,
      href: '/products',
    },
    {
      title: 'Total Clients',
      value: clients.length,
      icon: Users,
      href: '/clients',
    },
    {
      title: 'Total Suppliers',
      value: suppliers.length,
      icon: Truck,
      href: '/suppliers',
    },
    {
      title: 'Total Branches',
      value: branches.length,
      icon: Building2,
      href: '/branches',
    },
  ];

  const lowStockProducts = products.filter(p => p.stock < 100).slice(0, 5);

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Welcome to StockFlow
        </h1>
        <p className="text-muted-foreground">
          Here's a summary of your business.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map(({ title, value, icon: Icon, href }) => (
          <Card key={title} className="transition-shadow hover:shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{title}</CardTitle>
              <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{value}</div>
              <Link
                href={href}
                className="text-xs text-muted-foreground hover:text-primary"
              >
                View all
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-4">
          <CardHeader className="flex flex-row items-center">
            <div className="grid gap-2">
              <CardTitle>Low Stock Products</CardTitle>
              <CardDescription>
                Products that need your attention for restocking.
              </CardDescription>
            </div>
            <Button asChild size="sm" className="ml-auto gap-1">
              <Link href="/products">
                View All
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Product</TableHead>
                  <TableHead className="text-right">Stock</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {lowStockProducts.map(product => (
                  <TableRow key={product.id}>
                    <TableCell>
                      <div className="font-medium">{product.name}</div>
                      <div className="hidden text-sm text-muted-foreground md:inline">
                        {product.description}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <Badge
                        variant={product.stock < 60 ? 'destructive' : 'secondary'}
                      >
                        {product.stock}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>AI Restock Alert</CardTitle>
            <CardDescription>
              Get smart recommendations on when to restock items.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center p-6 text-center">
            <div className="mb-4">
              <Lightbulb className="h-16 w-16 text-primary" />
            </div>
            <p className="mb-4 text-sm text-muted-foreground">
              Leverage AI to analyze sales history and demand predictions for
              optimal inventory levels.
            </p>
            <Button asChild>
              <Link href="/reports/restock-alert">Generate Recommendation</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
