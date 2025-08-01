import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "../ui/button";
import { X, AlertTriangle, Info, CheckCircle, XCircle } from "lucide-react";
import { notificationService } from "./NotificationService";
import { Notification } from "./types";

interface ToastNotification extends Notification {
  duration?: number;
}

export function ToastNotifications() {
  const [toasts, setToasts] = useState<ToastNotification[]>([]);

  useEffect(() => {
    const unsubscribe = notificationService.subscribe((notifications) => {
      // Get only new unread notifications (last 5 seconds)
      const now = new Date();
      const newNotifications = notifications.filter(
        n => !n.isRead && 
        (now.getTime() - n.timestamp.getTime()) < 5000 &&
        !toasts.some(t => t.id === n.id)
      );

      if (newNotifications.length > 0) {
        const newToasts = newNotifications.map(n => ({
          ...n,
          duration: n.priority === "critical" ? 10000 : n.priority === "high" ? 7000 : 5000
        }));
        
        setToasts(prev => [...prev, ...newToasts]);
      }
    });

    return unsubscribe;
  }, [toasts]);

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const getIcon = (type: Notification["type"]) => {
    switch (type) {
      case "alert":
        return <AlertTriangle className="h-5 w-5" />;
      case "warning":
        return <XCircle className="h-5 w-5" />;
      case "system":
        return <Info className="h-5 w-5" />;
      case "update":
        return <CheckCircle className="h-5 w-5" />;
      case "info":
        return <Info className="h-5 w-5" />;
      default:
        return <Info className="h-5 w-5" />;
    }
  };

  const getColors = (type: Notification["type"], priority: Notification["priority"]) => {
    if (priority === "critical") {
      return "bg-red-600 text-white border-red-700";
    }
    
    switch (type) {
      case "alert":
        return priority === "high" ? "bg-red-500 text-white border-red-600" : "bg-orange-500 text-white border-orange-600";
      case "warning":
        return "bg-orange-500 text-white border-orange-600";
      case "system":
        return "bg-blue-500 text-white border-blue-600";
      case "update":
        return "bg-green-500 text-white border-green-600";
      case "info":
        return "bg-gray-500 text-white border-gray-600";
      default:
        return "bg-gray-500 text-white border-gray-600";
    }
  };

  useEffect(() => {
    // Auto-remove toasts after their duration
    toasts.forEach(toast => {
      if (toast.duration) {
        const timer = setTimeout(() => {
          removeToast(toast.id);
        }, toast.duration);

        return () => clearTimeout(timer);
      }
    });
  }, [toasts]);

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2 max-w-sm">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, x: 300, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 300, scale: 0.8 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className={`rounded-lg border p-4 shadow-lg ${getColors(toast.type, toast.priority)}`}
          >
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 mt-0.5">
                {getIcon(toast.type)}
              </div>
              
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-sm">{toast.title}</h4>
                <p className="text-sm opacity-90 mt-1 line-clamp-3">
                  {toast.message}
                </p>
                
                {toast.data && (toast.type === "alert") && (
                  <div className="mt-2 text-xs opacity-80">
                    {toast.data.country} • {toast.data.metric?.replace('_', ' ')}
                  </div>
                )}
              </div>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={() => removeToast(toast.id)}
                className="flex-shrink-0 h-6 w-6 p-0 hover:bg-white/20 text-current"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            {/* Progress bar for auto-dismiss */}
            {toast.duration && (
              <motion.div
                className="absolute bottom-0 left-0 h-1 bg-white/30 rounded-b-lg"
                initial={{ width: "100%" }}
                animate={{ width: "0%" }}
                transition={{ duration: toast.duration / 1000, ease: "linear" }}
              />
            )}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}