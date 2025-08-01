import { useState, useEffect } from "react";
import { Button } from "../ui/button";
import { ScrollArea } from "../ui/scroll-area";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Badge } from "../ui/badge";
import { CheckCheck, Filter, Trash2, BellOff } from "lucide-react";
import { NotificationItem } from "./NotificationItem";
import { notificationService } from "./NotificationService";
import { Notification, NotificationFilter, NotificationStats } from "./types";

interface NotificationCenterProps {
  compact?: boolean;
  maxHeight?: string;
}

export function NotificationCenter({ compact = false, maxHeight = "400px" }: NotificationCenterProps) {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [stats, setStats] = useState<NotificationStats | null>(null);
  const [filter, setFilter] = useState<NotificationFilter>({});
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const unsubscribe = notificationService.subscribe((newNotifications) => {
      setNotifications(newNotifications);
      setStats(notificationService.getStats());
    });

    return unsubscribe;
  }, []);

  const filteredNotifications = notificationService.getNotifications(filter);

  const handleMarkAsRead = (id: string) => {
    notificationService.markAsRead(id);
  };

  const handleDelete = (id: string) => {
    notificationService.deleteNotification(id);
  };

  const handleMarkAllAsRead = () => {
    notificationService.markAllAsRead();
  };

  const handleClearAll = () => {
    notificationService.clearAll();
  };

  if (!stats) {
    return <div>Loading notifications...</div>;
  }

  if (notifications.length === 0) {
    return (
      <div className="text-center py-8">
        <BellOff className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
        <p className="text-muted-foreground">No notifications yet</p>
        <p className="text-sm text-muted-foreground mt-1">
          You'll see alerts and updates here when they arrive
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold">Notifications</h3>
          <p className="text-sm text-muted-foreground">
            {stats.unread} unread of {stats.total} total
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter className="h-4 w-4" />
          </Button>
          
          {stats.unread > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleMarkAllAsRead}
            >
              <CheckCheck className="h-4 w-4" />
            </Button>
          )}
          
          <Button
            variant="ghost"
            size="sm"
            onClick={handleClearAll}
            className="text-destructive hover:text-destructive"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Stats */}
      {!compact && (
        <div className="flex items-center space-x-2">
          <Badge variant="outline">
            Alerts: {stats.byType.alert}
          </Badge>
          <Badge variant="outline">
            System: {stats.byType.system}
          </Badge>
          <Badge variant="outline">
            Warnings: {stats.byType.warning}
          </Badge>
        </div>
      )}

      {/* Filters */}
      {showFilters && (
        <div className="grid grid-cols-2 gap-4 p-4 bg-muted rounded-lg">
          <div>
            <label className="text-sm font-medium mb-2 block">Type</label>
            <Select
              value={filter.type || "all"}
              onValueChange={(value) => 
                setFilter({ ...filter, type: value === "all" ? undefined : value as Notification["type"] })
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="alert">Alerts</SelectItem>
                <SelectItem value="system">System</SelectItem>
                <SelectItem value="warning">Warnings</SelectItem>
                <SelectItem value="info">Info</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <label className="text-sm font-medium mb-2 block">Status</label>
            <Select
              value={filter.isRead === undefined ? "all" : filter.isRead ? "read" : "unread"}
              onValueChange={(value) => 
                setFilter({ 
                  ...filter, 
                  isRead: value === "all" ? undefined : value === "read" 
                })
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="unread">Unread</SelectItem>
                <SelectItem value="read">Read</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      )}

      {/* Notifications List */}
      <ScrollArea className="space-y-2" style={{ maxHeight }}>
        {compact ? (
          <div>
            {filteredNotifications.map((notification) => (
              <NotificationItem
                key={notification.id}
                notification={notification}
                onMarkAsRead={handleMarkAsRead}
                onDelete={handleDelete}
                compact={true}
              />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredNotifications.map((notification) => (
              <NotificationItem
                key={notification.id}
                notification={notification}
                onMarkAsRead={handleMarkAsRead}
                onDelete={handleDelete}
                compact={false}
              />
            ))}
          </div>
        )}
      </ScrollArea>
    </div>
  );
}