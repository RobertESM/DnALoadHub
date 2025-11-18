import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";

export default function Settings() {
  return (
    <div className="space-y-8 max-w-4xl">
      <div className="border-b pb-6">
        <h1 className="text-3xl font-light mb-2">Settings</h1>
        <p className="text-sm text-muted-foreground">
          Configure your DnA Load Hub preferences
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-semibold">Profile Settings</CardTitle>
          <CardDescription>Manage your account information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-xs font-semibold uppercase tracking-wider">
              Full Name
            </Label>
            <Input id="name" defaultValue="John Doe" data-testid="input-name" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider">
              Email Address
            </Label>
            <Input id="email" type="email" defaultValue="john.doe@company.com" data-testid="input-email" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="role" className="text-xs font-semibold uppercase tracking-wider">
              Role
            </Label>
            <Input id="role" defaultValue="Data Engineer" disabled data-testid="input-role" />
          </div>
          <Button data-testid="button-save-profile">Save Changes</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-semibold">Notifications</CardTitle>
          <CardDescription>Configure how you receive updates</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-sm font-medium">Process Completion</Label>
              <p className="text-xs text-muted-foreground">
                Receive notifications when processes complete successfully
              </p>
            </div>
            <Switch defaultChecked data-testid="switch-process-completion" />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-sm font-medium">Failure Alerts</Label>
              <p className="text-xs text-muted-foreground">
                Get notified immediately when a process fails
              </p>
            </div>
            <Switch defaultChecked data-testid="switch-failure-alerts" />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-sm font-medium">Weekly Summary</Label>
              <p className="text-xs text-muted-foreground">
                Receive a weekly summary of all ingestion activity
              </p>
            </div>
            <Switch data-testid="switch-weekly-summary" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-semibold">Unity Catalog Connection</CardTitle>
          <CardDescription>Database connection settings (read-only in prototype)</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label className="text-xs font-semibold uppercase tracking-wider">Catalog</Label>
            <Input value="cat_dnagb_dv" disabled />
          </div>
          <div className="space-y-2">
            <Label className="text-xs font-semibold uppercase tracking-wider">Schema</Label>
            <Input value="dnade_cz" disabled />
          </div>
          <p className="text-xs text-muted-foreground">
            Connection settings will be configurable in the full application
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
