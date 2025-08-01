import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../ui/dialog";
import { Button } from "../ui/button";
import { AlertTriangle } from "lucide-react";
import { AlertForm } from "./AlertForm";
import { NewAlert, AlertFormData } from "./types";

interface AlertDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAlertCreate: (alert: NewAlert) => void;
}

const initialFormData: AlertFormData = {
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
};

export function AlertDialog({ open, onOpenChange, onAlertCreate }: AlertDialogProps) {
  const [formData, setFormData] = useState<AlertFormData>(initialFormData);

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
    setFormData(initialFormData);
    onOpenChange(false);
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

        <form onSubmit={handleSubmit}>
          <AlertForm formData={formData} setFormData={setFormData} />
          
          <DialogFooter className="mt-6">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Create Alert</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}