export interface Notification {
  id: string;
  type: "alert" | "system" | "update" | "warning" | "info";
  title: string;
  message: string;
  timestamp: Date;
  isRead: boolean;
  alertId?: string; // Reference to alert that triggered this notification
  priority: "low" | "medium" | "high" | "critical";
  actions?: NotificationAction[];
  data?: Record<string, any>; // Additional data for the notification
}

export interface NotificationAction {
  id: string;
  label: string;
  type: "primary" | "secondary" | "destructive";
  onClick: () => void;
}

export interface NotificationFilter {
  type?: Notification["type"];
  priority?: Notification["priority"];
  isRead?: boolean;
  dateRange?: {
    start: Date;
    end: Date;
  };
}

export interface NotificationStats {
  total: number;
  unread: number;
  byType: Record<Notification["type"], number>;
  byPriority: Record<Notification["priority"], number>;
}