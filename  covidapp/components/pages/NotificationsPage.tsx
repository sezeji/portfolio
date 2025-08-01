import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Settings, Bell, TrendingUp, Shield, Info } from "lucide-react";
import { NotificationCenter } from "../notifications/NotificationCenter";
import { notificationService } from "../notifications/NotificationService";
import { NotificationStats } from "../notifications/types";

export function NotificationsPage() {
  const [stats, setStats] = useState<NotificationStats | null>(null);

  useEffect(() => {
    const unsubscribe = notificationService.subscribe(() => {
      setStats(notificationService.getStats());
    });

    return unsubscribe;
  }, []);

  const addTestNotification = () => {
    notificationService.addNotification({
      type: "system",
      title: "Test Notification",
      message: "This is a test notification to demonstrate the system",
      priority: "medium"
    });
  };

  const simulateAlertTrigger = () => {
    notificationService.triggerAlertNotification(
      "US Cases Monitor",
      "United States",
      "new_cases",
      75420,
      50000,
      "above"
    );
  };

  if (!stats) {
    return <div>Loading...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1>Notifications</h1>
          <p className="text-muted-foreground mt-1">
            Manage your COVID-19 alerts and system notifications
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button variant="outline" onClick={addTestNotification}>
            Add Test
          </Button>
          <Button variant="outline" onClick={simulateAlertTrigger}>
            Simulate Alert
          </Button>
          <Button variant="outline">
            <Settings className="h-4 w-4 mr-2" />
            Settings
          </Button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Bell className="h-5 w-5 text-blue-500" />
              <div>
                <p className="text-2xl font-bold">{stats.total}</p>
                <p className="text-sm text-muted-foreground">Total</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full" />
              <div>
                <p className="text-2xl font-bold">{stats.unread}</p>
                <p className="text-sm text-muted-foreground">Unread</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5 text-red-500" />
              <div>
                <p className="text-2xl font-bold">{stats.byType.alert}</p>
                <p className="text-sm text-muted-foreground">Alerts</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Shield className="h-5 w-5 text-orange-500" />
              <div>
                <p className="text-2xl font-bold">{stats.byPriority.high + stats.byPriority.critical}</p>
                <p className="text-sm text-muted-foreground">High Priority</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Notifications Tabs */}
      <Card>
        <CardHeader>
          <CardTitle>Notification Management</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all" className="space-y-4">
            <TabsList>
              <TabsTrigger value="all">
                All ({stats.total})
              </TabsTrigger>
              <TabsTrigger value="unread">
                Unread ({stats.unread})
              </TabsTrigger>
              <TabsTrigger value="alerts">
                Alerts ({stats.byType.alert})
              </TabsTrigger>
              <TabsTrigger value="system">
                System ({stats.byType.system})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="all">
              <NotificationCenter compact={false} maxHeight="600px" />
            </TabsContent>

            <TabsContent value="unread">
              <NotificationCenter compact={false} maxHeight="600px" />
            </TabsContent>

            <TabsContent value="alerts">
              <NotificationCenter compact={false} maxHeight="600px" />
            </TabsContent>

            <TabsContent value="system">
              <NotificationCenter compact={false} maxHeight="600px" />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Notification Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Notification Preferences</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4>Alert Notifications</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Email Notifications</p>
                    <p className="text-sm text-muted-foreground">Receive alerts via email</p>
                  </div>
                  <Badge variant="secondary">Enabled</Badge>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Push Notifications</p>
                    <p className="text-sm text-muted-foreground">Browser push notifications</p>
                  </div>
                  <Badge variant="secondary">Enabled</Badge>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">SMS Notifications</p>
                    <p className="text-sm text-muted-foreground">Critical alerts via SMS</p>
                  </div>
                  <Badge variant="outline">Disabled</Badge>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4>System Notifications</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Data Updates</p>
                    <p className="text-sm text-muted-foreground">When COVID data is updated</p>
                  </div>
                  <Badge variant="secondary">Enabled</Badge>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Weekly Reports</p>
                    <p className="text-sm text-muted-foreground">Weekly summary reports</p>
                  </div>
                  <Badge variant="secondary">Enabled</Badge>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Maintenance Alerts</p>
                    <p className="text-sm text-muted-foreground">System maintenance notifications</p>
                  </div>
                  <Badge variant="outline">Disabled</Badge>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}