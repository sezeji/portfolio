import { formatDistanceToNow } from "date-fns";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { AlertTriangle, Bell, Info, Settings, Trash2, X } from "lucide-react";
import { Notification } from "./types";

interface NotificationItemProps {
  notification: Notification;
  onMarkAsRead: (id: string) => void;
  onDelete: (id: string) => void;
  compact?: boolean;
}

export function NotificationItem({ notification, onMarkAsRead, onDelete, compact = false }: NotificationItemProps) {
  const getIcon = () => {
    switch (notification.type) {
      case "alert":
        return <AlertTriangle className="h-4 w-4" />;
      case "warning":
        return <AlertTriangle className="h-4 w-4" />;
      case "system":
        return <Settings className="h-4 w-4" />;
      case "update":
        return <Bell className="h-4 w-4" />;
      case "info":
        return <Info className="h-4 w-4" />;
      default:
        return <Bell className="h-4 w-4" />;
    }
  };

  const getIconColor = () => {
    switch (notification.type) {
      case "alert":
        return "text-red-500";
      case "warning":
        return "text-orange-500";
      case "system":
        return "text-blue-500";
      case "update":
        return "text-green-500";
      case "info":
        return "text-gray-500";
      default:
        return "text-gray-500";
    }
  };

  const getPriorityColor = () => {
    switch (notification.priority) {
      case "critical":
        return "destructive";
      case "high":
        return "destructive";
      case "medium":
        return "secondary";
      case "low":
        return "outline";
      default:
        return "outline";
    }
  };

  const formatTime = () => {
    return formatDistanceToNow(notification.timestamp, { addSuffix: true });
  };

  if (compact) {
    return (
      <div
        className={`flex items-start space-x-3 p-3 border-b last:border-b-0 hover:bg-muted/50 transition-colors ${
          !notification.isRead ? "bg-blue-50/50" : ""
        }`}
      >
        <div className={`mt-1 ${getIconColor()}`}>
          {getIcon()}
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium truncate">{notification.title}</p>
            <div className="flex items-center space-x-2 ml-2">
              <Badge variant={getPriorityColor()} className="text-xs">
                {notification.priority}
              </Badge>
              {!notification.isRead && (
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              )}
            </div>
          </div>
          <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
            {notification.message}
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            {formatTime()}
          </p>
        </div>

        <div className="flex items-center space-x-1">
          {!notification.isRead && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onMarkAsRead(notification.id)}
              className="h-8 w-8 p-0"
            >
              <X className="h-3 w-3" />
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDelete(notification.id)}
            className="h-8 w-8 p-0 text-destructive hover:text-destructive"
          >
            <Trash2 className="h-3 w-3" />
          </Button>
        </div>
      </div>
    );
  }

  return (
    <Card className={`${!notification.isRead ? "ring-2 ring-blue-200" : ""}`}>
      <CardContent className="p-4">
        <div className="flex items-start space-x-3">
          <div className={`mt-1 ${getIconColor()}`}>
            {getIcon()}
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-medium">{notification.title}</h4>
              <div className="flex items-center space-x-2">
                <Badge variant={getPriorityColor()}>
                  {notification.priority}
                </Badge>
                {!notification.isRead && (
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                )}
              </div>
            </div>
            
            <p className="text-muted-foreground mb-3">{notification.message}</p>
            
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                {formatTime()}
              </p>
              
              <div className="flex items-center space-x-2">
                {!notification.isRead && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onMarkAsRead(notification.id)}
                  >
                    Mark as Read
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onDelete(notification.id)}
                  className="text-destructive hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {notification.actions && notification.actions.length > 0 && (
              <div className="flex items-center space-x-2 mt-3 pt-3 border-t">
                {notification.actions.map((action) => (
                  <Button
                    key={action.id}
                    variant={action.type === "primary" ? "default" : action.type === "destructive" ? "destructive" : "outline"}
                    size="sm"
                    onClick={action.onClick}
                  >
                    {action.label}
                  </Button>
                ))}
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}