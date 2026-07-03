import React, { useState, useEffect } from 'react';
import { Layout, Menu, Button, Space, Avatar } from 'antd';
import { 
  FileTextOutlined, 
  DatabaseOutlined, 
  LayoutOutlined, 
  NodeIndexOutlined,
  UserOutlined, 
  LogoutOutlined,
  ClockCircleOutlined
} from '@ant-design/icons';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';

const { Header, Sider, Content } = Layout;

const MainLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleString());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const menuItems = [
    {
      key: '/prototype',
      icon: <DatabaseOutlined />,
      label: '原型入口',
    },
    {
      key: '/list',
      icon: <FileTextOutlined />,
      label: '定值单管理',
    },
    {
      key: '/visual',
      icon: <LayoutOutlined />,
      label: '接线图可视化查询',
    },
    {
      key: '/topology',
      icon: <NodeIndexOutlined />,
      label: '主网架拓扑图',
    }
  ];

  return (
    <Layout className="h-screen overflow-hidden">
      <Header className="flex items-center justify-between shadow-md z-10 px-6">
        <div className="flex items-center">
          <div className="text-xl font-bold text-white tracking-wide">
            国网巴中供电公司调度系统
          </div>
          <div className="ml-8 text-blue-100 flex items-center opacity-80 text-sm">
            巴中地调继电保护定值单管理模块
          </div>
        </div>
        
        <div className="flex items-center space-x-6">
          <div className="text-blue-100 flex items-center space-x-2">
            <ClockCircleOutlined className="opacity-70" />
            <span className="font-mono">{currentTime}</span>
          </div>
          
          <Space className="text-white border-l border-blue-400 pl-6 ml-6">
            <Avatar icon={<UserOutlined />} className="bg-blue-400" />
            <div className="flex flex-col leading-tight">
              <span className="text-sm font-medium">张建国</span>
              <span className="text-xs opacity-70">调度值长</span>
            </div>
            <Button 
              type="text" 
              icon={<LogoutOutlined />} 
              aria-label="退出登录"
              title="退出登录"
              onClick={() => {
                window.alert('原型环境不执行真实退出操作');
              }}
              className="text-white hover:text-red-200 ml-2"
            />
          </Space>
        </div>
      </Header>

      <Layout>
        <Sider 
          width={240} 
          theme="light" 
          className="shadow-sm border-r border-gray-100"
          collapsible={false}
        >
          <Menu
            mode="inline"
            selectedKeys={[location.pathname]}
            items={menuItems}
            onClick={({ key }) => navigate(key)}
            className="h-full border-none pt-4"
          />
        </Sider>
        
        <Content className="overflow-auto bg-sg-bg p-6">
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};

export default MainLayout;
