# Theme System Documentation

## Tổng quan

Hệ thống theme này hỗ trợ Light và Dark theme cho ứng dụng admin 3000Buy, tích hợp với Ant Design và CSS Variables.

## Cấu trúc file

```
src/
├── contexts/
│   └── ThemeContext.tsx          # Theme context definition
├── components/
│   ├── ThemeProvider/
│   │   └── ThemeProvider.tsx     # Theme provider component
│   ├── ThemeToggle/
│   │   └── ThemeToggle.tsx       # Theme toggle button
│   └── GlobalStyle/
│       └── GlobalStyle.css       # CSS với theme variables
├── hooks/
│   └── useTheme.ts              # Hook để sử dụng theme
└── theme/
    └── index.ts                 # Export tất cả theme utilities
```

## Cách sử dụng

### 1. Setup Theme Provider

Đã được setup trong `App.tsx`:

```tsx
import { ThemeProvider } from "./components/ThemeProvider/ThemeProvider";
import { GlobalStyle } from "./components/GlobalStyle/GlobalStyle";
import AppRoute from "./routes/AppRoute";

export default function App() {
  return (
    <ThemeProvider>
      <GlobalStyle>
        <AppRoute />
      </GlobalStyle>
    </ThemeProvider>
  );
}
```

### 2. Sử dụng Theme Hook

```tsx
import { useTheme } from '../hooks/useTheme';

function MyComponent() {
  const { currentTheme, toggleTheme, setTheme } = useTheme();
  
  return (
    <div>
      <p>Current theme: {currentTheme}</p>
      <button onClick={toggleTheme}>Toggle Theme</button>
      <button onClick={() => setTheme('dark')}>Set Dark</button>
      <button onClick={() => setTheme('light')}>Set Light</button>
    </div>
  );
}
```

### 3. Theme Toggle Button

Đã được thêm vào Header:

```tsx
import { ThemeToggle } from "../../../components/ThemeToggle/ThemeToggle";

// Trong Header component
<ThemeToggle />
```

## CSS Variables

Hệ thống sử dụng CSS Variables để quản lý màu sắc:

### Light Theme (mặc định)
```css
:root {
  --bg-color: #f0f2f5;
  --text-color: #000000d9;
  --card-bg: #ffffff;
  --border-color: #d9d9d9;
  --hover-bg: #f5f5f5;
  --header-bg: #ffffff;
  --sidebar-bg: #ffffff;
}
```

### Dark Theme
```css
[data-theme="dark"] {
  --bg-color: #000000;
  --text-color: #ffffff;
  --card-bg: #141414;
  --border-color: #303030;
  --hover-bg: #1f1f1f;
  --header-bg: #1f1f1f;
  --sidebar-bg: #001529;
}
```

## Sử dụng CSS Variables trong component

```tsx
// Sử dụng inline style
<div style={{ backgroundColor: 'var(--card-bg)', color: 'var(--text-color)' }}>
  Content
</div>

// Hoặc trong CSS class
.my-component {
  background-color: var(--card-bg);
  color: var(--text-color);
  border: 1px solid var(--border-color);
  transition: all 0.3s ease;
}
```

## Ant Design Theme Integration

Theme provider tự động cấu hình Ant Design theme:

- **Light theme**: Sử dụng `theme.defaultAlgorithm`
- **Dark theme**: Sử dụng `theme.darkAlgorithm`

Các component Ant Design sẽ tự động thay đổi theo theme hiện tại.

## LocalStorage Persistence

Theme được lưu tự động trong localStorage với key `'theme'`. Khi refresh trang, theme sẽ được khôi phục từ localStorage.

## Component được hỗ trợ

Các component sau đã được style cho dark theme:

- ✅ Header
- ✅ Sidebar/Menu
- ✅ Card
- ✅ Table
- ✅ Form/Input
- ✅ Select
- ✅ Dropdown
- ✅ Button

## Thêm hỗ trợ theme cho component mới

1. Sử dụng CSS variables thay vì hard-code màu
2. Thêm dark theme styles trong `GlobalStyle.css`:

```css
[data-theme="dark"] .my-new-component {
  background-color: var(--card-bg);
  color: var(--text-color);
  border-color: var(--border-color);
}
```

3. Sử dụng transition để tạo hiệu ứng mượt mà:

```css
.my-new-component {
  transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;
}
```

## Demo

Xem trang **Award Winner** để thấy demo đầy đủ của theme system với các component khác nhau.
