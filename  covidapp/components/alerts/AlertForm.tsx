import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Textarea } from "../ui/textarea";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Switch } from "../ui/switch";
import { Badge } from "../ui/badge";
import { Bell, Mail, Smartphone } from "lucide-react";
import { COUNTRIES, METRICS } from "./constants";
import { AlertFormData } from "./types";

interface AlertFormProps {
  formData: AlertFormData;
  setFormData: (data: AlertFormData) => void;
}

export function AlertForm({ formData, setFormData }: AlertFormProps) {
  const getMetricLabel = (value: string) => {
    return METRICS.find(m => m.value === value)?.label || value;
  };

  return (
    <div className="space-y-6">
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
            {COUNTRIES.map((country) => (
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
            {METRICS.map((metric) => (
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
    </div>
  );
}