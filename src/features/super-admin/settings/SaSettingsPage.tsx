import { PageHeader } from "@/components/common/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function SaSettingsPage() {
  return (
    <div className="max-w-3xl">
      <PageHeader title="Platform Settings" description="Global configuration for the CaféStack platform" />

      <div className="space-y-5">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">Platform Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="platform-name">Platform name</Label>
                <Input id="platform-name" defaultValue="CaféStack" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="support-email">Support email</Label>
                <Input id="support-email" defaultValue="support@cafestack.io" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">Defaults for New Restaurants</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">Auto-start trial period</p>
                <p className="text-xs text-muted-foreground">New sign-ups begin on a 14-day trial automatically.</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">Require owner approval for feature requests</p>
                <p className="text-xs text-muted-foreground">Restaurant owners cannot self-enable premium features.</p>
              </div>
              <Switch defaultChecked />
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button onClick={() => toast.success("Platform settings saved")}>Save changes</Button>
        </div>
      </div>
    </div>
  );
}
