# Socket.IO Integration với Chat CSKH Gateway

## Tổng quan

Frontend đã được tích hợp với backend ChatCSKH Gateway sử dụng namespace `/chat-cskh` với các events chính thức từ backend.

## Cấu hình

### 1. Biến môi trường (.env.local)
```bash
VITE_3000BUY_SOCKET=ws://localhost:3000
```

### 2. Backend Gateway
- **Namespace**: `/chat-cskh`
- **Authentication**: JWT token qua `socket.handshake.auth.token`
- **Auto join rooms**: `cskh_team` cho system users

## Events được implement

### 📥 **Incoming Events (từ Backend)**

#### Message Events
- `new_message` - Tin nhắn mới từ customer
- `message_sent` - Xác nhận tin nhắn đã gửi
- `message_error` - Lỗi khi gửi tin nhắn

#### Conversation Events  
- `new_conversation` - Cuộc hội thoại mới được tạo
- `new_unassigned_conversation` - Cuộc hội thoại chưa được assign
- `conversation_assigned` - Cuộc hội thoại được assign cho CSKH
- `conversation_closed` - Cuộc hội thoại được đóng

#### Real-time Indicators
- `user_typing` - Customer đang gõ tin nhắn
- `mark_as_read` - Tin nhắn/cuộc hội thoại được đánh dấu đã đọc

#### System Events
- `connection_success` - Kết nối thành công
- `connection_error` - Lỗi kết nối
- `notification` - Thông báo hệ thống

### 📤 **Outgoing Events (gửi đến Backend)**

#### Conversation Management
- `join_conversation` - Tham gia cuộc hội thoại
- `leave_conversation` - Rời khỏi cuộc hội thoại

#### Typing Indicators
- `typing_start` - Bắt đầu gõ
- `typing_stop` - Ngừng gõ

#### Message Status
- `mark_as_read` - Đánh dấu cuộc hội thoại đã đọc

## Tính năng đã implement

### ✅ **Real-time Chat**
- Nhận tin nhắn mới real-time
- Auto-scroll khi có tin nhắn mới
- Optimistic updates cho tin nhắn được gửi

### ✅ **Room Management**
- Auto join/leave conversation rooms
- Support multiple conversations

### ✅ **Typing Indicators**
- Hiển thị khi customer đang gõ
- Gửi typing events khi CSKH gõ
- Auto-stop typing sau 2 giây

### ✅ **Read Status**
- Đánh dấu cuộc hội thoại đã đọc khi CSKH xem
- Cập nhật unread count real-time

### ✅ **Connection Status**
- Hiển thị trạng thái kết nối trong UI
- Handle connection errors

### ✅ **Conversation Management**
- Nhận cuộc hội thoại mới
- Cập nhật conversation list real-time
- Support conversation assignment

## Architecture

### Frontend Components
```
src/
├── services/SocketService.ts     # Socket connection & events
├── contexts/SocketContext.tsx    # React context
├── hooks/useSocket.ts            # Custom hook
├── types/SocketEvents.ts         # Event constants
└── pages/ChatCSKH/ChatCSKH.tsx   # Main chat component
```

### Event Flow
```
1. User login → Socket connects with JWT
2. Join cskh_team room automatically  
3. Select conversation → Join conversation room
4. Send message → API call + optimistic update
5. Receive events → Update UI real-time
```

## Usage Examples

### 1. Lắng nghe tin nhắn mới
```tsx
socketService.on(EventChatCskh.NEW_MESSAGE, (message) => {
  setMessages(prev => [...prev, message]);
});
```

### 2. Join cuộc hội thoại
```tsx
socketService.joinConversation(conversationId);
```

### 3. Typing indicators
```tsx
// Start typing
socketService.startTyping(conversationId);

// Stop typing  
socketService.stopTyping(conversationId);
```

### 4. Mark as read
```tsx
socketService.markConversationAsRead(conversationId);
```

## Backend Integration Points

### Authentication
```typescript
// Socket connects với JWT token
socketService.connect(socketUrl); // Auto includes token
```

### Room Structure
- `cskh_team` - All CSKH members
- `conversation_{id}` - Specific conversation participants
- `user_{id}` - Individual user room
- `system_user_{id}` - Individual CSKH room

### Event Data Structure

#### NEW_MESSAGE
```typescript
{
  id: number;
  conversationId: number;
  senderId: number;
  senderType: 'user' | 'system_user';
  content: string;
  messageType: string;
  createdAt: string;
  // ... other fields
}
```

#### MARK_AS_READ
```typescript
{
  conversationId: number;
  isCustomer: boolean;
  oldUnreadCount: number;
  newUnreadCount: number;
  totalUnreadCount: number;
  updatedAt: Date;
}
```

#### USER_TYPING
```typescript
{
  conversationId: number;
  userType: 'customer' | 'cskh';
  userId: number;
  isTyping: boolean;
  timestamp: Date;
}
```

## Troubleshooting

### Connection Issues
1. Check `VITE_3000BUY_SOCKET` trong .env.local
2. Verify backend đang chạy trên đúng port
3. Check JWT token trong localStorage

### Events không nhận được
1. Verify đã join đúng conversation room
2. Check browser network tab cho WebSocket connection
3. Kiểm tra backend logs

### Typing indicators không hoạt động
1. Check conversation đã được selected
2. Verify socket connection active
3. Check timeout logic

## Security Notes

- JWT token được gửi qua `socket.handshake.auth.token`
- Backend validate token trước khi join rooms
- Chỉ CSKH users được join `cskh_team` room
- Access control được handle ở backend gateway

## Performance

- Auto-cleanup event listeners khi component unmount
- Debounced typing events (2 second timeout)
- Optimistic updates cho better UX
- Efficient room management
