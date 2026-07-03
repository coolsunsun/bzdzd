import React from 'react';
import { Button, Card, Divider, Space, Typography } from 'antd';
import { useNavigate } from 'react-router-dom';
import { CheckCircleOutlined, FileTextOutlined, LayoutOutlined, NodeIndexOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

const PrototypeHub = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-4">
      <Card className="shadow-sm border-none">
        <Title level={3} className="!mb-1">原型入口</Title>
        <Text type="secondary">
          用于给开发同学快速理解页面结构、核心流程与演示路径
        </Text>
        <Divider className="my-4" />
        <Space wrap>
          <Button type="primary" icon={<FileTextOutlined />} onClick={() => navigate('/list')}>
            定值单管理
          </Button>
          <Button icon={<LayoutOutlined />} onClick={() => navigate('/visual')}>
            接线图可视化查询
          </Button>
          <Button icon={<NodeIndexOutlined />} onClick={() => navigate('/topology')}>
            主网架拓扑图
          </Button>
        </Space>
      </Card>

      <Card className="shadow-sm border-none">
        <Title level={4} className="!mb-2">建议演示顺序</Title>
        <div className="space-y-2 text-sm text-slate-700">
          <div className="flex items-center space-x-2">
            <CheckCircleOutlined className="text-blue-600" />
            <span>定值单管理：列表筛选、详情、下发核对任务、核对任务抽屉</span>
          </div>
          <div className="flex items-center space-x-2">
            <CheckCircleOutlined className="text-blue-600" />
            <span>核对工作流：切换角色为运维/厂站人员提交核对，再切回调度员审核</span>
          </div>
          <div className="flex items-center space-x-2">
            <CheckCircleOutlined className="text-blue-600" />
            <span>接线图查询：站内图（兴文站风格）设备悬浮/点击查看定值</span>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default PrototypeHub;

