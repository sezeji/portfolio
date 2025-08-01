import { useState } from "react";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Switch } from "../ui/switch";
import { Trash2, Bell, BellOff } from "lucide-react";
import { NewAlert } from "./types";
import { METRICS } from "./constants";

interface AlertManagerProps {
  alerts: NewAlert[];
  onUpdateAlert: (id: string, updates: Partial<NewAlert>) => void;
  onDeleteAlert: (id: string) => void;
}

export function AlertManager({ alerts, onUpdateAlert, onDeleteAlert }: AlertManagerProps) {
  const getMetricLabel = (value: string) => {
    return METRICS.find(m => m.value === value)?.label || value;
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  if (alerts.length === 0) {
    return (
      <Card>
        <CardContent className="py-8 text-center">
          <BellOff className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground">No alerts configured yet.</p>
          <p className="text-sm text-muted-foreground mt-1">
            Click "Add Alert" to create your first COVID-19 monitoring alert.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3>Active Alerts ({alerts.length})</h3>
      </div>
      
      {alerts.map((alert) => (
        <Card key={alert.id}>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">{alert.name}</CardTitle>
              <div className="flex items-center space-x-2">
                <Switch
                  checked={alert.isActive}
                  onCheckedChange={(checked) => onUpdateAlert(alert.id, { isActive: checked })}
                />
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onDeleteAlert(alert.id)}
                  className="text-destructive hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline">{alert.country}</Badge>
                <Badge variant="outline">{getMetricLabel(alert.metric)}</Badge>
                <Badge variant={alert.condition === "above" ? "destructive" : "secondary"}>
                  {alert.condition} {alert.threshold}
                </Badge>
              </div>
              
              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                <span>Created {formatDate(alert.createdAt)}</span>
                <div className="flex items-center space-x-1">
                  <Bell className="h-3 w-3" />
                  <span>
                    {[
                      alert.notifications.email && "Email",
                      alert.notifications.push && "Push",
                      alert.notifications.sms && "SMS"
                    ].filter(Boolean).join(", ")}
                  </span>
                </div>
              </div>
              
              {alert.description && (
                <p className="text-sm text-muted-foreground">{alert.description}</p>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}