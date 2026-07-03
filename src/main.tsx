import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ConfigProvider } from 'antd';
import App from './App';
import './styles.scss';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#587246',
          colorInfo: '#4f8ea8',
          colorText: '#121417',
          colorTextSecondary: '#667085',
          colorBgBase: '#f7f8f5',
          borderRadius: 8,
          fontFamily:
            'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif',
        },
        components: {
          Button: {
            controlHeight: 44,
            borderRadius: 8,
            fontWeight: 600,
          },
        },
      }}
    >
      <App />
    </ConfigProvider>
  </StrictMode>,
);
