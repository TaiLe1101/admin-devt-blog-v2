# Socket.IO Examples - Các namespace hiện có

## Tổng quan

Hệ thống hiện tại đã implement 3 namespace mẫu để minh họa cách mở rộng:

1. **Chat CSKH** (`/chat-cskh`) - Đã tích hợp hoàn chỉnh ✅
2. **Notification** (`/notification`) - Ví dụ mẫu 📝
3. **Order Tracking** (`/order-tracking`) - Ví dụ mẫu 📝

## 1. Chat CSKH (/chat-cskh) ✅

**Trạng thái**: Hoàn chỉnh và đang sử dụng

**File liên quan**:
- `src/services/SocketService.ts` - ChatCskhSocketService
- `src/contexts/SocketContext.tsx` - Context cho chat
- `src/hooks/useSocket.ts` - Hook cho chat
- `src/types/SocketEvents.ts` - Event constants
- `src/pages/ChatCSKH/ChatCSKH.tsx` - Component sử dụng

**Features**:
- Real-time messaging
- Typing indicators
- Join/leave conversations
- Mark messages as read
- Connection status monitoring

**Usage**:
```typescript
// Trong component
const { socketService, isConnected } = useSocket();

// Join conversation
socketService.joinConversation(conversationId);

// Send typing indicator
socketService.startTyping(conversationId);

// Mark as read
socketService.markConversationAsRead(conversationId);
```

## 2. Notification (/notification) 📝

**Trạng thái**: Ví dụ mẫu - chưa kết nối backend

**File liên quan**:
- `src/services/NotificationSocketService.ts` - Service
- `src/contexts/NotificationContext.tsx` - Context
- `src/hooks/useNotification.ts` - Hook
- `src/types/NotificationSocketEvents.ts` - Events
- `src/components/NotificationDemo/NotificationDemo.tsx` - Demo component

**Features**:
- Real-time notifications
- Mark as read/unread
- Delete notifications
- Unread count tracking
- Browser notifications
- Connection status

**Usage**:
```typescript
// Trong App.tsx, wrap với provider
<NotificationProvider>
  <YourApp />
</NotificationProvider>

// Trong component
const { 
  notifications, 
  unreadCount, 
  markAsRead, 
  deleteNotification 
} = useNotification();

// Auto-receive notifications via context
// Manual actions
markAsRead(notificationId);
deleteNotification(notificationId);
```

**Demo component**: Đã tạo `NotificationDemo` component để test UI

## 3. Order Tracking (/order-tracking) 📝

**Trạng thái**: Ví dụ mẫu - chưa kết nối backend

**File liên quan**:
- `src/services/OrderTrackingSocketService.ts` - Service

**Features**:
- Track order status
- Real-time location updates
- Order assignment notifications
- Shipper location tracking

**Usage**:
```typescript
// Initialize service
orderTrackingSocketService.connect('ws://localhost:3001');

// Set event handlers
orderTrackingSocketService.setEventHandlers({
  onOrderStatusChanged: (status) => {
    console.log('Order status:', status);
  },
  onLocationUpdated: (location) => {
    console.log('Location:', location);
  }
});

// Track specific order
orderTrackingSocketService.trackOrder('order-123');

// Update status (admin)
orderTrackingSocketService.updateOrderStatus({
  orderId: 'order-123',
  status: 'shipping',
  description: 'Package on the way'
});
```

## 4. Socket Manager 🔧

**File**: `src/services/SocketManager.ts`

Quản lý tất cả socket connections:

```typescript
import { socketManager } from '../services/SocketManager';

// Initialize all services
socketManager.initialize();

// Connect specific services
socketManager.connectChatCskh();
socketManager.connectNotification('user-123');
socketManager.connectOrderTracking();

// Or connect all at once
socketManager.connectAll('user-123');

// Check connection status
const status = socketManager.getConnectionStatus();
console.log(status); // { 'chat-cskh': true, 'notification': true, ... }

// Get specific service instance
const chatService = socketManager.getService('chat-cskh');

// Cleanup on app shutdown
socketManager.cleanup();
```

## Cách test các ví dụ

### 1. Test Chat CSKH ✅

Đã hoạt động hoàn chỉnh trong `/chat-cskh` page.

### 2. Test Notification Demo

1. Thêm vào App.tsx:
```typescript
import { NotificationProvider } from './contexts/NotificationContext';
import NotificationDemo from './components/NotificationDemo/NotificationDemo';

function App() {
  return (
    <NotificationProvider>
      {/* Existing app */}
      <NotificationDemo /> {/* Thêm component demo */}
    </NotificationProvider>
  );
}
```

2. Component sẽ hiển thị:
   - Connection status
   - Notification bell với badge
   - List notifications
   - Mark as read/delete buttons
   - Debug info

### 3. Test Order Tracking

Tạo component demo tương tự:

```typescript
// src/components/OrderTrackingDemo/OrderTrackingDemo.tsx
import React, { useEffect, useState } from 'react';
import { orderTrackingSocketService } from '../../services/OrderTrackingSocketService';

const OrderTrackingDemo: React.FC = () => {
  const [orders, setOrders] = useState([]);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    orderTrackingSocketService.connect('ws://localhost:3001');
    
    orderTrackingSocketService.setEventHandlers({
      onOrderStatusChanged: (status) => {
        console.log('Order status changed:', status);
        // Update orders state
      },
      onConnectionStatusChanged: (status) => {
        setIsConnected(status === 'connected');
      }
    });

    return () => {
      orderTrackingSocketService.disconnect();
    };
  }, []);

  return (
    <div>
      <h2>Order Tracking Demo</h2>
      <div>Status: {isConnected ? 'Connected' : 'Disconnected'}</div>
      {/* Demo UI */}
    </div>
  );
};
```

## Backend Requirements

Để các ví dụ hoạt động hoàn chỉnh, backend cần implement:

### 1. Notification namespace
```javascript
// backend/src/notification.gateway.ts
@WebSocketGateway({ namespace: 'notification' })
export class NotificationGateway {
  @SubscribeMessage('join_user_room')
  handleJoinUserRoom(@MessageBody() data: { userId: string }) {
    // Join user to personal notification room
  }

  @SubscribeMessage('mark_as_read')
  handleMarkAsRead(@MessageBody() data: { notificationId: string }) {
    // Mark notification as read
  }

  // Emit to specific user
  sendNotificationToUser(userId: string, notification: any) {
    this.server.to(\`user_\${userId}\`).emit('notification_received', notification);
  }
}
```

### 2. Order Tracking namespace
```javascript
// backend/src/order-tracking.gateway.ts
@WebSocketGateway({ namespace: 'order-tracking' })
export class OrderTrackingGateway {
  @SubscribeMessage('track_order')
  handleTrackOrder(@MessageBody() data: { orderId: string }) {
    // Join order tracking room
  }

  @SubscribeMessage('update_location')
  handleLocationUpdate(@MessageBody() data: LocationData) {
    // Broadcast location to order room
  }
}
```

## Next Steps

1. **Implement backend gateways** cho notification và order tracking
2. **Test real connection** với backend
3. **Add error handling** và retry logic
4. **Performance optimization** (batching, throttling)
5. **Add more namespaces** theo nhu cầu:
   - `/admin-chat` - Chat giữa admins
   - `/live-stream` - Live streaming events
   - `/game` - Game events
   - `/analytics` - Real-time analytics

## Tài liệu liên quan

- [SOCKET_EXPANSION_GUIDE.md](./SOCKET_EXPANSION_GUIDE.md) - Hướng dẫn mở rộng chi tiết
- [SOCKET_IO_GUIDE.md](./SOCKET_IO_GUIDE.md) - Hướng dẫn chung về Socket.IO
- Backend documentation (khi có)

## Support

Nếu cần hỗ trợ thêm namespace mới hoặc gặp vấn đề, tham khảo:
1. Các ví dụ có sẵn
2. File hướng dẫn mở rộng
3. BaseSocketService để hiểu abstract methods
4. SocketManager để hiểu cách quản lý nhiều connections
