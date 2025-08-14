# Hướng dẫn mở rộng Socket.IO cho nhiều namespace

## Tổng quan kiến trúc

Hệ thống Socket.IO đã được thiết kế với kiến trúc mở rộng, bao gồm:

1. **BaseSocketService** (Abstract): Class cơ sở cho tất cả socket services
2. **Concrete Services**: Các service cụ thể cho từng namespace
3. **SocketManager**: Quản lý tất cả socket connections
4. **Context & Hooks**: Chia sẻ socket state trong React components

## Cấu trúc hiện tại

```
src/services/
├── BaseSocketService.ts          # Abstract base class
├── SocketService.ts              # ChatCskhSocketService (/chat-cskh)
├── NotificationSocketService.ts  # NotificationSocketService (/notification)
├── OrderTrackingSocketService.ts # OrderTrackingSocketService (/order-tracking)
└── SocketManager.ts              # Global socket manager

src/contexts/
├── SocketContext.tsx             # Context cho chat CSKH
├── NotificationContext.tsx       # Context cho notification
└── ...                          # Contexts khác cho từng namespace

src/hooks/
├── useSocket.ts                  # Hook cho chat CSKH
├── useNotification.ts            # Hook cho notification
└── ...                          # Hooks khác cho từng namespace

src/types/
├── SocketEvents.ts               # Events cho chat CSKH
├── NotificationSocketEvents.ts   # Events cho notification
└── ...                          # Events khác cho từng namespace
```

## Cách thêm namespace mới

### Bước 1: Tạo Socket Service mới

Tạo file `src/services/[NamespaceService].ts`:

```typescript
import { BaseSocketService } from './BaseSocketService';

// Định nghĩa interfaces cho data và event handlers
export interface YourData {
  id: string;
  // ... other properties
}

export interface YourEventHandlers {
  onSomethingHappened: (data: YourData) => void;
  onConnectionStatusChanged: (status: 'connected' | 'disconnected' | 'reconnecting') => void;
}

export class YourSocketService extends BaseSocketService {
  private eventHandlers: Partial<YourEventHandlers> = {};

  constructor() {
    super('/your-namespace'); // Namespace của bạn
  }

  // Implement abstract methods từ BaseSocketService
  protected setupCustomEventListeners(): void {
    this.setupYourEventListeners();
  }

  protected onConnect(): void {
    console.log('[YourSocket] Connected');
    this.eventHandlers.onConnectionStatusChanged?.('connected');
  }

  protected onDisconnect(): void {
    console.log('[YourSocket] Disconnected');
    this.eventHandlers.onConnectionStatusChanged?.('disconnected');
  }

  protected onError(error: any): void {
    console.error('[YourSocket] Error:', error);
  }

  // Public API methods
  setEventHandlers(handlers: Partial<YourEventHandlers>) {
    this.eventHandlers = { ...this.eventHandlers, ...handlers };
  }

  // Các methods cụ thể cho namespace của bạn
  doSomething(data: any): void {
    if (!this.socket) return;
    this.socket.emit('your_event', data);
  }

  // Setup event listeners cho namespace này
  private setupYourEventListeners(): void {
    if (!this.socket) return;

    this.socket.on('something_happened', (data: YourData) => {
      this.eventHandlers.onSomethingHappened?.(data);
    });

    // Connection events
    this.socket.on('connect', () => {
      this.eventHandlers.onConnectionStatusChanged?.('connected');
    });

    this.socket.on('disconnect', () => {
      this.eventHandlers.onConnectionStatusChanged?.('disconnected');
    });
  }
}

// Singleton instance
export const yourSocketService = new YourSocketService();
```

### Bước 2: Tạo Event Constants

Tạo file `src/types/YourSocketEvents.ts`:

```typescript
export const YourEvents = {
  // Client to server events
  DO_SOMETHING: 'do_something',
  JOIN_ROOM: 'join_room',
  LEAVE_ROOM: 'leave_room',
  
  // Server to client events
  SOMETHING_HAPPENED: 'something_happened',
  STATUS_CHANGED: 'status_changed',
} as const;

export type YourEventType = typeof YourEvents[keyof typeof YourEvents];

// Event payload interfaces
export interface DoSomethingPayload {
  data: string;
}

export interface SomethingHappenedPayload {
  id: string;
  message: string;
  timestamp: string;
}
```

### Bước 3: Tạo Context (Optional)

Nếu muốn chia sẻ socket state trong React, tạo file `src/contexts/YourContext.tsx`:

```typescript
import React, { createContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { yourSocketService } from '../services/YourSocketService';
import type { YourData } from '../services/YourSocketService';

interface YourContextType {
  data: YourData[];
  connectionStatus: 'connected' | 'disconnected' | 'reconnecting';
  doSomething: (data: any) => void;
  isConnected: boolean;
}

const YourContext = createContext<YourContextType | undefined>(undefined);

export { YourContext };

interface YourProviderProps {
  children: ReactNode;
}

export const YourProvider: React.FC<YourProviderProps> = ({ children }) => {
  const [data, setData] = useState<YourData[]>([]);
  const [connectionStatus, setConnectionStatus] = useState<'connected' | 'disconnected' | 'reconnecting'>('disconnected');

  useEffect(() => {
    // Initialize socket
    yourSocketService.connect('ws://localhost:3001');
    
    // Set event handlers
    yourSocketService.setEventHandlers({
      onSomethingHappened: (newData: YourData) => {
        setData(prev => [...prev, newData]);
      },
      onConnectionStatusChanged: (status) => {
        setConnectionStatus(status);
      }
    });

    return () => {
      yourSocketService.disconnect();
    };
  }, []);

  const doSomething = (data: any) => {
    yourSocketService.doSomething(data);
  };

  const contextValue: YourContextType = {
    data,
    connectionStatus,
    doSomething,
    isConnected: connectionStatus === 'connected',
  };

  return (
    <YourContext.Provider value={contextValue}>
      {children}
    </YourContext.Provider>
  );
};
```

### Bước 4: Tạo Hook (Optional)

Tạo file `src/hooks/useYour.ts`:

```typescript
import { useContext } from 'react';
import { YourContext } from '../contexts/YourContext';

export const useYour = () => {
  const context = useContext(YourContext);
  if (context === undefined) {
    throw new Error('useYour must be used within a YourProvider');
  }
  return context;
};
```

### Bước 5: Cập nhật SocketManager

Thêm methods vào `src/services/SocketManager.ts`:

```typescript
import { yourSocketService } from './YourSocketService';

export class SocketManager {
  // ... existing code ...

  /**
   * Kết nối your service
   */
  public connectYour(): void {
    try {
      if (!this.connectedServices.has('your-namespace')) {
        yourSocketService.connect(SOCKET_URL);
        this.connectedServices.add('your-namespace');
        console.log('[SocketManager] Your service connected');
      }
    } catch (error) {
      console.error('[SocketManager] Failed to connect Your service:', error);
    }
  }

  /**
   * Ngắt kết nối your service
   */
  public disconnectYour(): void {
    try {
      if (this.connectedServices.has('your-namespace')) {
        yourSocketService.disconnect();
        this.connectedServices.delete('your-namespace');
        console.log('[SocketManager] Your service disconnected');
      }
    } catch (error) {
      console.error('[SocketManager] Failed to disconnect Your service:', error);
    }
  }

  // Cập nhật method connectAll
  public connectAll(userId: string): void {
    console.log(\`[SocketManager] Connecting all services for user: \${userId}\`);
    
    this.connectChatCskh();
    this.connectNotification(userId);
    this.connectOrderTracking();
    this.connectYour(); // Thêm service mới
  }

  // Cập nhật method disconnectAll
  public disconnectAll(): void {
    console.log('[SocketManager] Disconnecting all services');
    
    this.disconnectChatCskh();
    this.disconnectNotification();
    this.disconnectOrderTracking();
    this.disconnectYour(); // Thêm service mới
  }

  // Cập nhật method getService
  public getService<T extends BaseSocketService>(
    serviceName: 'chat-cskh' | 'notification' | 'order-tracking' | 'your-namespace'
  ): T | null {
    switch (serviceName) {
      // ... existing cases ...
      case 'your-namespace':
        return yourSocketService as unknown as T;
      default:
        console.warn(\`[SocketManager] Unknown service: \${serviceName}\`);
        return null;
    }
  }
}
```

### Bước 6: Sử dụng trong Component

```typescript
import React from 'react';
import { useYour } from '../hooks/useYour';

const YourComponent: React.FC = () => {
  const { data, connectionStatus, doSomething, isConnected } = useYour();

  const handleButtonClick = () => {
    doSomething({ message: 'Hello from frontend!' });
  };

  return (
    <div>
      <h2>Your Feature</h2>
      <div>Status: {connectionStatus}</div>
      <button onClick={handleButtonClick} disabled={!isConnected}>
        Do Something
      </button>
      
      <div>
        {data.map(item => (
          <div key={item.id}>{item.message}</div>
        ))}
      </div>
    </div>
  );
};

export default YourComponent;
```

## Ví dụ thực tế

### 1. Admin Chat (/admin-chat)

```typescript
// AdminChatSocketService.ts
export class AdminChatSocketService extends BaseSocketService {
  constructor() {
    super('/admin-chat');
  }

  // Methods cho admin chat: broadcast, moderate, manage users...
  broadcastMessage(message: string): void {
    this.emit('broadcast_message', { message });
  }

  moderateUser(userId: string, action: 'mute' | 'ban' | 'kick'): void {
    this.emit('moderate_user', { userId, action });
  }
}
```

### 2. Live Streaming (/live-stream)

```typescript
// LiveStreamSocketService.ts
export class LiveStreamSocketService extends BaseSocketService {
  constructor() {
    super('/live-stream');
  }

  joinStream(streamId: string): void {
    this.emit('join_stream', { streamId });
  }

  sendComment(streamId: string, comment: string): void {
    this.emit('send_comment', { streamId, comment });
  }

  sendReaction(streamId: string, reaction: string): void {
    this.emit('send_reaction', { streamId, reaction });
  }
}
```

### 3. Game System (/game)

```typescript
// GameSocketService.ts
export class GameSocketService extends BaseSocketService {
  constructor() {
    super('/game');
  }

  joinGame(gameId: string): void {
    this.emit('join_game', { gameId });
  }

  makeMove(gameId: string, move: any): void {
    this.emit('make_move', { gameId, move });
  }

  leaveGame(gameId: string): void {
    this.emit('leave_game', { gameId });
  }
}
```

## Best Practices

### 1. Error Handling

```typescript
export class YourSocketService extends BaseSocketService {
  protected onError(error: any): void {
    console.error('[YourSocket] Error:', error);
    
    // Log error to monitoring service
    // this.errorLogger.log(error);
    
    // Notify user
    this.eventHandlers.onError?.(error);
  }

  protected onConnect(): void {
    console.log('[YourSocket] Connected');
    
    // Re-subscribe to necessary events after reconnection
    this.resubscribeAfterReconnect();
  }

  private resubscribeAfterReconnect(): void {
    // Re-join rooms, re-subscribe to events, etc.
  }
}
```

### 2. Performance Optimization

```typescript
export class YourSocketService extends BaseSocketService {
  private eventQueue: any[] = [];
  private isProcessing = false;

  // Batch events để tránh spam
  private batchEvents(event: any): void {
    this.eventQueue.push(event);
    
    if (!this.isProcessing) {
      this.isProcessing = true;
      setTimeout(() => {
        this.processBatch();
      }, 100); // Process batch every 100ms
    }
  }

  private processBatch(): void {
    const events = this.eventQueue.splice(0);
    this.eventHandlers.onBatchUpdate?.(events);
    this.isProcessing = false;
  }
}
```

### 3. Testing

```typescript
// Tạo mock service cho testing
export class MockYourSocketService implements YourSocketService {
  // Implement same interface but with mock behavior
}

// Trong test
const mockService = new MockYourSocketService();
// Test component với mock service
```

## Troubleshooting

### Common Issues

1. **Connection fails**: Kiểm tra URL, authentication, CORS
2. **Events not received**: Kiểm tra event names, namespace
3. **Memory leaks**: Cleanup listeners trong useEffect
4. **Performance issues**: Batch events, debounce frequent updates

### Debug Tools

```typescript
// Enable debug mode
export class YourSocketService extends BaseSocketService {
  private debugMode = process.env.NODE_ENV === 'development';

  private debug(message: string, data?: any): void {
    if (this.debugMode) {
      console.log(\`[YourSocket Debug] \${message}\`, data);
    }
  }
}
```

## Tài liệu tham khảo

- [Socket.IO Client API](https://socket.io/docs/v4/client-api/)
- [Socket.IO Namespaces](https://socket.io/docs/v4/namespaces/)
- [React Context API](https://reactjs.org/docs/context.html)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## Kết luận

Với kiến trúc này, bạn có thể dễ dàng thêm bất kỳ namespace nào mà không ảnh hưởng đến code hiện có. Mỗi namespace được quản lý độc lập nhưng vẫn tuân theo pattern chung, giúp code dễ maintain và scale.
