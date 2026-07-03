import React from 'react'
import ReactDOM from 'react-dom/client'
import { ConfigProvider } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import App from './App.jsx'
import './index.css'

try {
  const rootElement = document.getElementById('root');
  if (!rootElement) {
    console.error('未找到 root 元素！');
  } else {
    const root = ReactDOM.createRoot(rootElement);
    root.render(
      <React.StrictMode>
        <ConfigProvider
          locale={zhCN}
          theme={{
            token: {
              colorPrimary: '#005EB8',
              borderRadius: 8,
              colorSuccess: '#009E5F',
              colorWarning: '#faad14',
              colorError: '#D93026',
            },
          }}
        >
          <App />
        </ConfigProvider>
      </React.StrictMode>
    );
    console.log('App 已挂载 (Step 1)');
  }
} catch (error) {
  document.body.innerHTML = `<h1 style="color: red; padding: 20px;">渲染错误: ${error.message}</h1>`;
  console.error('应用启动失败:', error);
}
