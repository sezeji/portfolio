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

export interface AlertFormData {
  name: string;
  country: string;
  metric: string;
  threshold: string;
  condition: "above" | "below";
  description: string;
  notifications: {
    email: boolean;
    push: boolean;
    sms: boolean;
  };
}