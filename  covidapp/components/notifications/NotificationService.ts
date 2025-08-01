import { Notification, NotificationStats, NotificationFilter } from "./types";

class NotificationService {
  private notifications: Notification[] = [];
  private listeners: Set<(notifications: Notification[]) => void> = new Set();

  constructor() {
    // Add some sample notifications for demo
    this.addSampleNotifications();
  }

  private addSampleNotifications() {
    const sampleNotifications: Notification[] = [
      {
        id: "1",
        type: "alert",
        title: "COVID-19 Alert Triggered",
        message: "New cases in United States exceeded threshold of 50,000 (Current: 52,340)",
        timestamp: new Date(Date.now() - 2 * 60 * 1000), // 2 minutes ago
        isRead: false,
        priority: "high",
        data: { country: "United States", metric: "new_cases", value: 52340, threshold: 50000 }
      },
      {
        id: "2",
        type: "system",
        title: "Data Updated",
        message: "COVID-19 statistics have been updated with the latest WHO data",
        timestamp: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
        isRead: false,
        priority: "medium"
      },
      {
        id: "3",
        type: "warning",
        title: "Alert Configuration Issue",
        message: "Your alert 'Global Deaths Monitor' may have configuration issues",
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
        isRead: true,
        priority: "medium"
      },
      {
        id: "4",
        type: "info",
        title: "Weekly Report Available",
        message: "Your weekly COVID-19 analytics report is ready for download",
        timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
        isRead: true,
        priority: "low"
      },
      {
        id: "5",
        type: "alert",
        title: "Vaccination Alert",
        message: "Daily vaccinations in India below threshold of 1,000,000 (Current: 847,230)",
        timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
        isRead: true,
        priority: "medium",
        data: { country: "India", metric: "new_vaccinations", value: 847230, threshold: 1000000 }
      }
    ];

    this.notifications = sampleNotifications;
  }

  subscribe(listener: (notifications: Notification[]) => void) {
    this.listeners.add(listener);
    listener(this.notifications);
    
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notifyListeners() {
    this.listeners.forEach(listener => listener([...this.notifications]));
  }

  addNotification(notification: Omit<Notification, "id" | "timestamp" | "isRead">) {
    const newNotification: Notification = {
      ...notification,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date(),
      isRead: false
    };

    this.notifications.unshift(newNotification);
    this.notifyListeners();
    return newNotification;
  }

  markAsRead(id: string) {
    const notification = this.notifications.find(n => n.id === id);
    if (notification) {
      notification.isRead = true;
      this.notifyListeners();
    }
  }

  markAllAsRead() {
    this.notifications.forEach(n => n.isRead = true);
    this.notifyListeners();
  }

  deleteNotification(id: string) {
    this.notifications = this.notifications.filter(n => n.id !== id);
    this.notifyListeners();
  }

  clearAll() {
    this.notifications = [];
    this.notifyListeners();
  }

  getNotifications(filter?: NotificationFilter): Notification[] {
    let filtered = [...this.notifications];

    if (filter?.type) {
      filtered = filtered.filter(n => n.type === filter.type);
    }

    if (filter?.priority) {
      filtered = filtered.filter(n => n.priority === filter.priority);
    }

    if (filter?.isRead !== undefined) {
      filtered = filtered.filter(n => n.isRead === filter.isRead);
    }

    if (filter?.dateRange) {
      filtered = filtered.filter(n => 
        n.timestamp >= filter.dateRange!.start && 
        n.timestamp <= filter.dateRange!.end
      );
    }

    return filtered.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
  }

  getStats(): NotificationStats {
    const stats: NotificationStats = {
      total: this.notifications.length,
      unread: this.notifications.filter(n => !n.isRead).length,
      byType: {
        alert: 0,
        system: 0,
        update: 0,
        warning: 0,
        info: 0
      },
      byPriority: {
        low: 0,
        medium: 0,
        high: 0,
        critical: 0
      }
    };

    this.notifications.forEach(notification => {
      stats.byType[notification.type]++;
      stats.byPriority[notification.priority]++;
    });

    return stats;
  }

  // Method to trigger notifications from alerts
  triggerAlertNotification(alertName: string, country: string, metric: string, value: number, threshold: number, condition: "above" | "below") {
    const title = "COVID-19 Alert Triggered";
    const message = `${metric.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())} in ${country} ${condition} threshold of ${threshold.toLocaleString()} (Current: ${value.toLocaleString()})`;
    
    this.addNotification({
      type: "alert",
      title,
      message,
      priority: value > threshold * 1.5 || value < threshold * 0.5 ? "critical" : "high",
      data: { country, metric, value, threshold, condition, alertName }
    });
  }
}

export const notificationService = new NotificationService();