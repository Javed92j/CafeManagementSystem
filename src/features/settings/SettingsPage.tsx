import { PageHeader } from "@/components/common/PageHeader";
import { useTenantStore } from "@/stores/tenantStore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { Info } from "lucide-react";

export default function SettingsPage() {
  const tenant = useTenantStore((s) => s.getCurrentTenant());

  return (
    <div className="max-w-3xl">
      <PageHeader title="Settings" description="Manage your business configuration" />

      <Tabs defaultValue="profile">
        <TabsList className="mb-5 flex-wrap">
          <TabsTrigger value="profile">Business Profile</TabsTrigger>
          <TabsTrigger value="users">Users &amp; Roles</TabsTrigger>
          <TabsTrigger value="tax">Tax &amp; Invoice</TabsTrigger>
          <TabsTrigger value="printer">Printer</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold">Business Profile</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="biz-name">Business name</Label>
                  <Input id="biz-name" defaultValue={tenant.name} />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="biz-owner">Owner name</Label>
                  <Input id="biz-owner" defaultValue={tenant.ownerName} />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="biz-email">Email</Label>
                  <Input id="biz-email" defaultValue={tenant.email} />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="biz-phone">Phone</Label>
                  <Input id="biz-phone" defaultValue={tenant.phone} />
                </div>
                <div className="space-y-1.5 sm:col-span-2">
                  <Label htmlFor="biz-address">Address</Label>
                  <Input id="biz-address" defaultValue={`${tenant.address}, ${tenant.city}`} />
                </div>
              </div>
              <div className="flex justify-end">
                <Button onClick={() => toast.success("Business profile saved")}>Save changes</Button>
              </div>
            </CardContent>
          </Card>

          <Card className="mt-4 border-dashed">
            <CardContent className="flex items-start gap-3 p-4 text-sm text-muted-foreground">
              <Info className="mt-0.5 size-4 shrink-0" />
              Feature availability (POS, Inventory, Payroll, etc.) is controlled by your platform administrator and
              cannot be changed from here.
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="users">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold">Users &amp; Roles</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {["Owner", "Manager", "Cashier", "Waiter", "Chef"].map((role) => (
                <div key={role} className="flex items-center justify-between rounded-lg border border-border px-3 py-2.5">
                  <span className="text-sm font-medium text-foreground">{role}</span>
                  <Button variant="outline" size="sm">
                    Manage
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tax">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold">Tax &amp; Invoice</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="tax-rate">Default tax rate (%)</Label>
                  <Input id="tax-rate" type="number" defaultValue={5} />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="gst">GSTIN / Tax ID</Label>
                  <Input id="gst" placeholder="29ABCDE1234F1Z5" />
                </div>
                <div className="space-y-1.5 sm:col-span-2">
                  <Label htmlFor="invoice-prefix">Invoice number prefix</Label>
                  <Input id="invoice-prefix" defaultValue="INV-" />
                </div>
              </div>
              <div className="flex justify-end">
                <Button onClick={() => toast.success("Tax settings saved")}>Save changes</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="printer">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold">Printer</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">Auto-print KOT on send</p>
                  <p className="text-xs text-muted-foreground">Print kitchen tickets automatically when sent.</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">Auto-print receipt on payment</p>
                  <p className="text-xs text-muted-foreground">Print customer receipt after checkout.</p>
                </div>
                <Switch />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold">Notifications</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">Low stock alerts</p>
                  <p className="text-xs text-muted-foreground">Get notified when inventory falls below threshold.</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">New reservation alerts</p>
                  <p className="text-xs text-muted-foreground">Notify staff when a new reservation is made.</p>
                </div>
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
