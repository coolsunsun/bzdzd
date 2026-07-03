import React, { useState } from 'react';
import { Card, Select, Space, Button, Tooltip, Drawer, Descriptions, Tag, Typography, Badge, message } from 'antd';
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";
import { ZoomInOutlined, ZoomOutOutlined, ReloadOutlined, FullscreenOutlined, ShareAltOutlined } from '@ant-design/icons';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const { Title, Text } = Typography;

// Node definitions
const nodes = [
  { id: 'BZ', name: '500kV 巴中站', type: '500kV', x: 600, y: 400, color: '#ef4444' }, // Red
  { id: 'XW', name: '220kV 兴文站', type: '220kV', x: 600, y: 250, color: '#8b5cf6' }, // Purple
  { id: 'CC', name: '220kV 草池站', type: '220kV', x: 800, y: 250, color: '#8b5cf6' },
  { id: 'GJ', name: '220kV 观井站', type: '220kV', x: 400, y: 250, color: '#8b5cf6' },
  { id: 'PX', name: '220kV 盘兴站', type: '220kV', x: 400, y: 550, color: '#8b5cf6' },
  { id: 'CY', name: '220kV 朝阳站', type: '220kV', x: 600, y: 550, color: '#8b5cf6' },
  { id: 'ZG', name: '220kV 张公站', type: '220kV', x: 800, y: 550, color: '#8b5cf6' },

  // 110kV Nodes (Grouped roughly by 220kV source)
  // XW
  { id: 'YT', name: '110kV 玉堂', type: '110kV', x: 550, y: 150, color: '#3b82f6' },
  { id: 'XJ', name: '110kV 谢家', type: '110kV', x: 600, y: 150, color: '#3b82f6' },
  { id: 'WW', name: '110kV 望王', type: '110kV', x: 650, y: 150, color: '#3b82f6' },
  
  // PX
  { id: 'DFS', name: '110kV 大佛寺', type: '110kV', x: 250, y: 450, color: '#3b82f6' },
  { id: 'LSH', name: '110kV 莲山湖', type: '110kV', x: 250, y: 500, color: '#3b82f6' },
  { id: 'EY', name: '110kV 恩阳', type: '110kV', x: 250, y: 550, color: '#3b82f6' },
  { id: 'MA', name: '110kV 马鞍', type: '110kV', x: 250, y: 600, color: '#3b82f6' },
  { id: 'XL', name: '110kV 兴隆', type: '110kV', x: 250, y: 650, color: '#3b82f6' },
  { id: 'HJB', name: '110kV 何家梆', type: '110kV', x: 350, y: 650, color: '#3b82f6' },

  // CC
  { id: 'TJ', name: '110kV 通江', type: '110kV', x: 950, y: 150, color: '#3b82f6' },
  { id: 'YA', name: '110kV 永安', type: '110kV', x: 950, y: 200, color: '#3b82f6' },
  { id: 'BQ', name: '110kV 板桥', type: '110kV', x: 950, y: 250, color: '#3b82f6' },
  { id: 'GM', name: '110kV 高明', type: '110kV', x: 950, y: 300, color: '#3b82f6' },
  { id: 'LS', name: '110kV 岭上', type: '110kV', x: 950, y: 350, color: '#3b82f6' },

  // GJ
  { id: 'NJ', name: '110kV 南江', type: '110kV', x: 250, y: 150, color: '#3b82f6' },
  { id: 'SBY', name: '110kV 石板垭', type: '110kV', x: 250, y: 200, color: '#3b82f6' },
  { id: 'ZP', name: '110kV 寨坡', type: '110kV', x: 250, y: 250, color: '#3b82f6' },
  { id: 'JZ', name: '110kV 集州', type: '110kV', x: 250, y: 300, color: '#3b82f6' },
  { id: 'HL', name: '110kV 海螺', type: '110kV', x: 250, y: 350, color: '#3b82f6' },

  // ZG
  { id: 'PC', name: '110kV 平昌', type: '110kV', x: 950, y: 450, color: '#3b82f6' },
  { id: 'FH', name: '110kV 凤凰', type: '110kV', x: 950, y: 500, color: '#3b82f6' },
  { id: 'XY', name: '110kV 信义', type: '110kV', x: 950, y: 550, color: '#3b82f6' },
  { id: 'NP', name: '110kV 南坪', type: '110kV', x: 950, y: 600, color: '#3b82f6' },
  { id: 'SG', name: '110kV 曙光', type: '110kV', x: 950, y: 650, color: '#3b82f6' },
  { id: 'XK', name: '110kV 溪口', type: '110kV', x: 850, y: 650, color: '#3b82f6' },

  // CY
  { id: 'CN', name: '110kV 城南', type: '110kV', x: 550, y: 650, color: '#3b82f6' },
  { id: 'YJB', name: '110kV 杨家坝', type: '110kV', x: 600, y: 650, color: '#3b82f6' },
  { id: 'JK', name: '110kV 经开', type: '110kV', x: 650, y: 650, color: '#3b82f6' },
  { id: 'LT', name: '110kV 龙台', type: '110kV', x: 700, y: 650, color: '#3b82f6' },
  { id: 'TK', name: '110kV 同凯', type: '110kV', x: 750, y: 650, color: '#3b82f6' },

  // External Grid
  { id: 'EXT_DZ', name: '达州电网', type: 'External', x: 1050, y: 700, color: '#64748b' },
  { id: 'EXT_NC', name: '南充电网', type: 'External', x: 100, y: 700, color: '#64748b' },
];

// Edges definition
const edges = [
  // 500kV to 220kV
  { source: 'BZ', target: 'XW', type: '500kV' },
  { source: 'BZ', target: 'PX', type: '500kV' },
  { source: 'BZ', target: 'CC', type: '500kV' },
  { source: 'BZ', target: 'GJ', type: '500kV' },
  { source: 'BZ', target: 'ZG', type: '500kV' },
  { source: 'BZ', target: 'CY', type: '500kV' },

  // 220kV Ring / Connectors
  { source: 'XW', target: 'CC', type: '220kV' },
  { source: 'CC', target: 'GJ', type: '220kV' },
  { source: 'PX', target: 'CY', type: '220kV' },

  // External connections
  { source: 'ZG', target: 'EXT_DZ', type: '220kV', label: '张复一线/二线' },
  { source: 'PC', target: 'EXT_DZ', type: '110kV_Standby', label: '石平线(热备用)' },
  { source: 'NP', target: 'EXT_DZ', type: '110kV_Standby', label: '石平线(热备用)' },
  { source: 'EY', target: 'EXT_NC', type: '110kV_Standby', label: '丰恩线(热备用)' },

  // 220kV to 110kV
  // XW
  { source: 'XW', target: 'YT', type: '110kV' }, { source: 'XW', target: 'XJ', type: '110kV' }, { source: 'XW', target: 'WW', type: '110kV' },
  // PX
  { source: 'PX', target: 'DFS', type: '110kV' }, { source: 'PX', target: 'LSH', type: '110kV' }, { source: 'PX', target: 'EY', type: '110kV' },
  { source: 'PX', target: 'MA', type: '110kV' }, { source: 'PX', target: 'XL', type: '110kV' }, { source: 'PX', target: 'HJB', type: '110kV' },
  // CC
  { source: 'CC', target: 'TJ', type: '110kV' }, { source: 'CC', target: 'YA', type: '110kV' }, { source: 'CC', target: 'BQ', type: '110kV' },
  { source: 'CC', target: 'GM', type: '110kV' }, { source: 'CC', target: 'LS', type: '110kV' },
  // GJ
  { source: 'GJ', target: 'NJ', type: '110kV' }, { source: 'GJ', target: 'SBY', type: '110kV' }, { source: 'GJ', target: 'ZP', type: '110kV' },
  { source: 'GJ', target: 'JZ', type: '110kV' }, { source: 'GJ', target: 'HL', type: '110kV' },
  // ZG
  { source: 'ZG', target: 'PC', type: '110kV' }, { source: 'ZG', target: 'FH', type: '110kV' }, { source: 'ZG', target: 'XY', type: '110kV' },
  { source: 'ZG', target: 'NP', type: '110kV' }, { source: 'ZG', target: 'SG', type: '110kV' }, { source: 'ZG', target: 'XK', type: '110kV' },
  // CY
  { source: 'CY', target: 'CN', type: '110kV' }, { source: 'CY', target: 'YJB', type: '110kV' }, { source: 'CY', target: 'JK', type: '110kV' },
  { source: 'CY', target: 'LT', type: '110kV' }, { source: 'CY', target: 'TK', type: '110kV' },
];

const GridTopology = () => {
  const navigate = useNavigate();
  const [selectedNode, setSelectedNode] = useState(null);
  const [isDrawerVisible, setIsDrawerVisible] = useState(false);
  const [mode, setMode] = useState('normal');

  const modeLabels = {
    normal: '正常运行方式',
    summer: '迎峰度夏特殊方式',
    maintenance: '检修特殊方式'
  };

  const handleExport = () => {
    const svg = document.querySelector('[data-topology-svg="true"]');
    if (!svg) return;
    const blob = new Blob([new XMLSerializer().serializeToString(svg)], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `巴中电网主网架拓扑图_${modeLabels[mode]}.svg`;
    link.click();
    URL.revokeObjectURL(url);
    message.success('拓扑图已导出');
  };

  const handleFullscreen = () => {
    const target = document.querySelector('[data-topology-container="true"]');
    if (target?.requestFullscreen) target.requestFullscreen();
  };

  const handleNodeClick = (node) => {
    setSelectedNode(node);
    setIsDrawerVisible(true);
  };

  const getEdgeStyle = (type) => {
    switch (type) {
      case '500kV': return { stroke: '#ef4444', strokeWidth: 3, strokeDasharray: 'none' };
      case '220kV': return { stroke: '#8b5cf6', strokeWidth: 2, strokeDasharray: 'none' };
      case '110kV': return { stroke: '#3b82f6', strokeWidth: 1.5, strokeDasharray: 'none' };
      case '110kV_Standby': return { stroke: '#94a3b8', strokeWidth: 1.5, strokeDasharray: '4 4' };
      default: return { stroke: '#cbd5e1', strokeWidth: 1 };
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex justify-between items-center mb-4">
        <div>
          <Title level={4} className="!m-0">巴中电网主网架拓扑图</Title>
          <Text type="secondary">2026年朝阳站110kV配套投运后 · {modeLabels[mode]}</Text>
        </div>
        <Space>
          <Select value={mode} onChange={setMode} style={{ width: 180 }}>
            <Select.Option value="normal">正常运行方式</Select.Option>
            <Select.Option value="summer">迎峰度夏特殊方式</Select.Option>
            <Select.Option value="maintenance">检修特殊方式</Select.Option>
          </Select>
          <Button icon={<ShareAltOutlined />} onClick={handleExport}>导出拓扑</Button>
        </Space>
      </div>

      <Card data-topology-container="true" className="flex-1 shadow-sm overflow-hidden" styles={{ body: { padding: 0, height: '100%', position: 'relative' } }}>
        <TransformWrapper
          initialScale={1}
          minScale={0.5}
          maxScale={4}
          centerOnInit
          limitToBounds={false}
        >
          {({ zoomIn, zoomOut, resetTransform }) => (
            <>
              <div className="absolute top-4 right-4 z-10 bg-white p-1 rounded-md shadow-md flex flex-col gap-2">
                <Tooltip title="放大" placement="left">
                  <Button type="text" icon={<ZoomInOutlined />} onClick={() => zoomIn()} />
                </Tooltip>
                <Tooltip title="缩小" placement="left">
                  <Button type="text" icon={<ZoomOutOutlined />} onClick={() => zoomOut()} />
                </Tooltip>
                <Tooltip title="重置视角" placement="left">
                  <Button type="text" icon={<ReloadOutlined />} onClick={() => resetTransform()} />
                </Tooltip>
                <Tooltip title="适应屏幕" placement="left">
                  <Button type="text" aria-label="全屏查看" icon={<FullscreenOutlined />} onClick={handleFullscreen} />
                </Tooltip>
              </div>

              <div className="absolute top-4 left-4 z-10 bg-white/80 backdrop-blur-sm p-3 rounded-md shadow-sm border border-gray-100">
                <div className="text-sm font-semibold mb-2">图例说明</div>
                <div className="flex flex-col gap-2 text-xs">
                  <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-red-500"></div>500kV 变电站/线路</div>
                  <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-purple-500"></div>220kV 变电站/线路</div>
                  <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-blue-500"></div>110kV 变电站/线路</div>
                  <div className="flex items-center gap-2"><div className="w-4 h-0.5 border-t-2 border-dashed border-slate-400"></div>热备用线路</div>
                </div>
              </div>

              <TransformComponent wrapperStyle={{ width: "100%", height: "calc(100vh - 180px)", backgroundColor: '#f8fafc' }}>
                <svg data-topology-svg="true" width="1200" height="800" className="bg-slate-50">
                  <defs>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5"/>
                    </pattern>
                    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur stdDeviation="3" result="blur" />
                      <feComposite in="SourceGraphic" in2="blur" operator="over" />
                    </filter>
                  </defs>
                  
                  <rect width="100%" height="100%" fill="url(#grid)" />

                  {/* Edges */}
                  {edges.map((edge, index) => {
                    const sourceNode = nodes.find(n => n.id === edge.source);
                    const targetNode = nodes.find(n => n.id === edge.target);
                    if (!sourceNode || !targetNode) return null;
                    
                    const style = getEdgeStyle(edge.type);
                    
                    return (
                      <g key={`edge-${index}`}>
                        <motion.line
                          x1={sourceNode.x}
                          y1={sourceNode.y}
                          x2={targetNode.x}
                          y2={targetNode.y}
                          stroke={style.stroke}
                          strokeWidth={style.strokeWidth}
                          strokeDasharray={style.strokeDasharray}
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 1.5, ease: "easeOut" }}
                        />
                        {edge.label && (
                          <text 
                            x={(sourceNode.x + targetNode.x) / 2} 
                            y={(sourceNode.y + targetNode.y) / 2 - 5}
                            fontSize="10"
                            fill="#64748b"
                            textAnchor="middle"
                            className="bg-white"
                          >
                            {edge.label}
                          </text>
                        )}
                      </g>
                    );
                  })}

                  {/* Nodes */}
                  {nodes.map(node => (
                    <g 
                      key={node.id} 
                      transform={`translate(${node.x}, ${node.y})`}
                      onClick={() => handleNodeClick(node)}
                      className="cursor-pointer"
                    >
                      <motion.circle
                        r={node.type === '500kV' ? 14 : node.type === '220kV' ? 10 : 7}
                        fill={node.color}
                        whileHover={{ scale: 1.3, filter: "url(#glow)" }}
                        whileTap={{ scale: 0.9 }}
                      />
                      <text
                        y={node.type === '500kV' ? 25 : 20}
                        fontSize={node.type === '500kV' ? "12" : "10"}
                        fontWeight="bold"
                        fill="#334155"
                        textAnchor="middle"
                        style={{ userSelect: 'none' }}
                      >
                        {node.name}
                      </text>
                    </g>
                  ))}
                </svg>
              </TransformComponent>
            </>
          )}
        </TransformWrapper>
      </Card>

      <Drawer
        title={selectedNode?.name}
        placement="right"
        onClose={() => setIsDrawerVisible(false)}
        open={isDrawerVisible}
        width={400}
      >
        {selectedNode && (
          <div className="flex flex-col gap-4">
            <Descriptions column={1} bordered size="small">
              <Descriptions.Item label="节点类型">
                <Tag color={selectedNode.color}>{selectedNode.type}</Tag>
              </Descriptions.Item>
              <Descriptions.Item label="调度管辖">
                {selectedNode.type === '500kV' ? '省调' : '巴中地调'}
              </Descriptions.Item>
              <Descriptions.Item label="运行状态">
                <Badge status="success" text="正常运行" />
              </Descriptions.Item>
              <Descriptions.Item label="接线方式">
                双母线运行 (部分开关热备用)
              </Descriptions.Item>
            </Descriptions>

            <Card size="small" title="相关定值单" className="shadow-sm">
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <Text>主变保护定值单 DZ-2026-012</Text>
                <Button type="link" size="small" onClick={() => navigate('/list')}>查看</Button>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <Text>110kV 线路定值单 DZ-2026-045</Text>
                <Button type="link" size="small" onClick={() => navigate('/list')}>查看</Button>
              </div>
            </Card>

            <Button type="primary" block onClick={() => navigate('/visual')}>切换至单线图视图</Button>
          </div>
        )}
      </Drawer>
    </div>
  );
};

export default GridTopology;
