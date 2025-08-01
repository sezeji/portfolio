import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Switch } from "./ui/switch";
import { Badge } from "./ui/badge";
import { AlertTriangle, Bell, Mail, Smartphone } from "lucide-react";

interface AlertDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAlertCreate: (alert: NewAlert) => void;
}

export interface NewAlert {
  id: string;
  name: string;
  country: string;
  metric: string;
  threshold: number;
  condition: "above" | "below";
  description: string;
  notifications: {
    email: boolean;
    push: boolean;
    sms: boolean;
  };
  isActive: boolean;
  createdAt: Date;
}

export function AlertDialog({ open, onOpenChange, onAlertCreate }: AlertDialogProps) {
  const [formData, setFormData] = useState({
    name: "",
    country: "",
    metric: "",
    threshold: "",
    condition: "above" as const,
    description: "",
    notifications: {
      email: true,
      push: true,
      sms: false,
    },
  });

  const countries = [
    "Global", "United States", "China", "India", "Brazil", "Russia", "France", 
    "United Kingdom", "Germany", "Italy", "Spain", "Canada", "Australia", "Japan"
  ];

  const metrics = [
    { value: "new_cases", label: "New Cases (Daily)" },
    { value: "total_cases", label: "Total Cases" },
    { value: "new_deaths", label: "New Deaths (Daily)" },
    { value: "total_deaths", label: "Total Deaths" },
    { value: "new_vaccinations", label: "New Vaccinations (Daily)" },
    { value: "total_vaccinations", label: "Total Vaccinations" },
    { value: "hospital_patients", label: "Hospital Patients" },
    { value: "icu_patients", label: "ICU Patients" },
    { value: "positivity_rate", label: "Test Positivity Rate (%)" },
    { value: "reproduction_rate", label: "Reproduction Rate (R)" },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.country || !formData.metric || !formData.threshold) {
      return;
    }

    const newAlert: NewAlert = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.name,
      country: formData.country,
      metric: formData.metric,
      threshold: parseFloat(formData.threshold),
      condition: formData.condition,
      description: formData.description,
      notifications: formData.notifications,
      isActive: true,
      createdAt: new Date(),
    };

    onAlertCreate(newAlert);
    
    // Reset form
    setFormData({
      name: "",
      country: "",
      metric: "",
      threshold: "",
      condition: "above",
      description: "",
      notifications: {
        email: true,
        push: true,
        sms: false,
      },
    });
    
    onOpenChange(false);
  };

  const getMetricLabel = (value: string) => {
    return metrics.find(m => m.value === value)?.label || value;
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-orange-500" />
            Create COVID-19 Alert
          </DialogTitle>
          <DialogDescription>
            Set up an alert to monitor COVID-19 metrics and get notified when thresholds are reached.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Alert Name */}
          <div className="space-y-2">
            <Label htmlFor="alert-name">Alert Name *</Label>
            <Input
              id="alert-name"
              placeholder="e.g., US Daily Cases Alert"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>

          {/* Country Selection */}
          <div className="space-y-2">
            <Label htmlFor="country">Country/Region *</Label>
            <Select value={formData.country} onValueChange={(value) => setFormData({ ...formData, country: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Select a country" />
              </SelectTrigger>
              <SelectContent>
                {countries.map((country) => (
                  <SelectItem key={country} value={country}>
                    {country}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Metric Selection */}
          <div className="space-y-2">
            <Label htmlFor="metric">Metric to Monitor *</Label>
            <Select value={formData.metric} onValueChange={(value) => setFormData({ ...formData, metric: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Select a metric" />
              </SelectTrigger>
              <SelectContent>
                {metrics.map((metric) => (
                  <SelectItem key={metric.value} value={metric.value}>
                    {metric.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Threshold Configuration */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="condition">Condition</Label>
              <RadioGroup
                value={formData.condition}
                onValueChange={(value: "above" | "below") => setFormData({ ...formData, condition: value })}
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="above" id="above" />
                  <Label htmlFor="above">Above threshold</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="below" id="below" />
                  <Label htmlFor="below">Below threshold</Label>
                </div>
              </RadioGroup>
            </div>

            <div className="space-y-2">
              <Label htmlFor="threshold">Threshold Value *</Label>
              <Input
                id="threshold"
                type="number"
                placeholder="e.g., 10000"
                value={formData.threshold}
                onChange={(e) => setFormData({ ...formData, threshold: e.target.value })}
                required
              />
            </div>
          </div>

          {/* Preview */}
          {formData.country && formData.metric && formData.threshold && (
            <div className="bg-muted p-4 rounded-lg">
              <Label className="text-sm font-medium">Alert Preview:</Label>
              <p className="text-sm text-muted-foreground mt-1">
                Notify me when <Badge variant="outline">{getMetricLabel(formData.metric)}</Badge> in{" "}
                <Badge variant="outline">{formData.country}</Badge> goes{" "}
                <Badge variant={formData.condition === "above" ? "destructive" : "secondary"}>
                  {formData.condition}
                </Badge>{" "}
                {formData.threshold}
              </p>
            </div>
          )}

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Description (Optional)</Label>
            <Textarea
              id="description"
              placeholder="Additional notes about this alert..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
            />
          </div>

          {/* Notification Preferences */}
          <div className="space-y-4">
            <Label>Notification Methods</Label>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <Label htmlFor="email-notifications">Email Notifications</Label>
                </div>
                <Switch
                  id="email-notifications"
                  checked={formData.notifications.email}
                  onCheckedChange={(checked) =>
                    setFormData({
                      ...formData,
                      notifications: { ...formData.notifications, email: checked },
                    })
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Bell className="h-4 w-4 text-muted-foreground" />
                  <Label htmlFor="push-notifications">Push Notifications</Label>
                </div>
                <Switch
                  id="push-notifications"
                  checked={formData.notifications.push}
                  onCheckedChange={(checked) =>
                    setFormData({
                      ...formData,
                      notifications: { ...formData.notifications, push: checked },
                    })
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Smartphone className="h-4 w-4 text-muted-foreground" />
                  <Label htmlFor="sms-notifications">SMS Notifications</Label>
                </div>
                <Switch
                  id="sms-notifications"
                  checked={formData.notifications.sms}
                  onCheckedChange={(checked) =>
                    setFormData({
                      ...formData,
                      notifications: { ...formData.notifications, sms: checked },
                    })
                  }
                />
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Create Alert</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>