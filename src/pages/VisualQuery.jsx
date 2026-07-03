import React, { useEffect, useMemo, useState } from 'react';
import { Button, Empty, Select, Space, Tabs, Tree, Typography, Alert, Drawer, Form, Input, Table, Modal, Descriptions, Tag, Badge, message, Radio, Divider, DatePicker, Upload } from 'antd';
import { ReloadOutlined, ZoomInOutlined, ZoomOutOutlined, SettingOutlined, WarningOutlined, InfoCircleOutlined, ExclamationCircleOutlined, PlusOutlined, ImportOutlined, HistoryOutlined, LinkOutlined, CheckCircleOutlined, CloseCircleOutlined, FileTextOutlined, UploadOutlined, EyeOutlined } from '@ant-design/icons';
import { TransformComponent, TransformWrapper } from 'react-zoom-pan-pinch';
import { TOPOLOGY_DATA } from '../data/topologyData';
import { useNavigate } from 'react-router-dom';

const { Text } = Typography;

// --- Data Preparation ---
const BASICS = {
  whole: { title: '巴中全网潮流图', dataKey: 'bazhong' },
  counties: [
    { key: 'nanjiang', title: '南江潮流图', dataKey: 'nanjiang' },
    { key: 'pingchang', title: '平昌潮流图', dataKey: 'pingchang' },
    { key: 'tongjiang', title: '通江潮流图', dataKey: 'tongjiang' },
    { key: 'bazhou_enyang', title: '巴州/恩阳潮流图', dataKey: 'bazhou_enyang' }
  ],
  stations: [
    { county: '巴州/恩阳', stations: [
      { key: 'bz500_station', title: '500kV巴中站', dataKey: 'bz500_station' },
      { key: 'xw220_station', title: '220kV兴文站', dataKey: 'xw220_station' }
    ] },
    { county: '南江', stations: [] },
    { county: '平昌', stations: [] },
    { county: '通江', stations: [] }
  ]
};

const getAllDevices = () => {
  const devicesMap = new Map();
      Object.values(TOPOLOGY_DATA).forEach(diagram => {
        // Collect switches inside nodes
        diagram.nodes.forEach(n => {
          if (n.type === 'breaker' || n.type === 'disconnector') {
            if (!devicesMap.has(n.id)) {
              devicesMap.set(n.id, { id: n.id, name: n.label, type: n.type === 'breaker' ? '开关' : '刀闸', station: diagram.title });
            }
          }
      if (n.switches) {
        n.switches.forEach(sw => {
          if (!devicesMap.has(sw.id)) {
            devicesMap.set(sw.id, { id: sw.id, name: sw.name, type: '开关', station: n.label });
          }
        });
      }
    });
    // Collect line switches
    diagram.edges.forEach(e => {
      const sourceNode = diagram.nodes.find(n => n.id === e.source);
      const targetNode = diagram.nodes.find(n => n.id === e.target);
      const sName = sourceNode ? sourceNode.label : e.source;
      const tName = targetNode ? targetNode.label : e.target;
      
      if (e.sourceSwitch && !devicesMap.has(e.sourceSwitch)) {
        devicesMap.set(e.sourceSwitch, { id: e.sourceSwitch, name: `${sName}至${tName}线路 ${sName}侧开关`, type: '线路开关', station: sName });
      }
      if (e.targetSwitch && !devicesMap.has(e.targetSwitch)) {
        devicesMap.set(e.targetSwitch, { id: e.targetSwitch, name: `${sName}至${tName}线路 ${tName}侧开关`, type: '线路开关', station: tName });
      }
    });
  });
  return Array.from(devicesMap.values());
};

const ALL_DEVICES = getAllDevices();

const INITIAL_MODES = [
  {
    id: 'normal_pre_chaoyang',
    name: '正常运行方式（朝阳站配套投运前）',
    scope: '巴中地调管辖 220kV/110kV 网络',
    desc: '按母线结排原则，220kV/110kV 分区分片运行',
    note: '220kV兴文/盘兴/草池/张公/观井/朝阳母线按Ⅰ、Ⅱ母联络运行；110kV以220kV站为中心分区供电；丰恩线、石平线按热备用要求执行。'
  },
  {
    id: 'normal_post_chaoyang',
    name: '正常运行方式（朝阳站配套投运后）',
    scope: '巴中地调管辖 220kV/110kV 网络',
    desc: '朝阳站加入分区供电，优化110kV主供关系',
    note: '朝阳站主供：城南、杨家坝、经开、龙台、同凯；兴文主供缩减为玉堂、谢家、望王；其余分区按第四章执行。'
  },
  {
    id: 'maintenance_n-1',
    name: 'N-1 检修方式',
    scope: '检修/异常/事故方式',
    desc: '单线/单变停运时按原则调整元件结排',
    note: '旁路代路按“代路在被代路开关运行母线上代路”原则；双母线站事故/检修方式及时调整运行元件分布。'
  },
  {
    id: 'summer_peak',
    name: '迎峰度夏特殊方式',
    scope: '迎峰度夏期间',
    desc: '按潮流计算优化供电与分流，提升可靠性',
    note: '盘朝线投运形成第二个220kV环网分流；壁州燃机、新途风电并网改善电源结构；储能降低盘兴站主变下网压力。'
  },
  {
    id: 'emergency',
    name: '事故应急方式',
    scope: '事故/异常处置',
    desc: '优先保证安全稳定运行，必要时停电换电倒供',
    note: '严禁500kV单独与110kV及以下形成电磁环网；110kV倒供必须采取停电换电方式。'
  }
];

const INITIAL_BINDINGS = {
  'normal_pre_chaoyang': {
    'sw-bz500-1': { code: 'DZ-2024-001', status: '生效中', values: { '差动速断': '8.0A', '比率差动': '2.0A' } },
    'sw-bz500-2': { code: 'DZ-2024-002', status: '生效中', values: { '差动速断': '8.0A', '比率差动': '2.0A' } },
    'sw-xw220-1': { code: 'DZ-2024-003', status: '已作废', values: { '差动速断': '5.0A' } }, // 模拟已作废预警
    'sw-line-bz-xw-1': { code: 'DZ-2024-010', status: '生效中', values: { '距离I': '1.2Ω', '零序I': '5.0A' } },
    'sw-line-bz-xw-2': { code: 'DZ-2024-011', status: '生效中', values: { '距离I': '1.2Ω', '零序I': '5.0A' } }
  },
  'summer_peak': {
    'sw-bz500-1': { code: 'DZ-2024-101', status: '生效中', values: { '差动速断': '8.5A', '比率差动': '2.5A' } }
  }
};

const ROLES = [
  { value: 'admin', label: '调度值长/保护主管 (全量权限)' },
  { value: 'dispatcher', label: '当班调度员 (下发与审核)' },
  { value: 'operator', label: '运维/厂站人员 (接收与核对)' },
  { value: 'guest', label: '只读访客 (基础查询)' }
];

// --- SVG Render Component ---
function SvgDiagramCanvas({ title, dataKey, bindings, onDeviceHover, onDeviceLeave, onDeviceClick }) {
  const data = TOPOLOGY_DATA[dataKey];

  if (!data) {
    return (
      <div className="h-[calc(100vh-250px)] bg-[#0a0a0a] rounded-md shadow-sm border border-slate-700 flex items-center justify-center">
        <Empty description={<span className="text-slate-400">暂无拓扑数据: {title}</span>} />
      </div>
    );
  }

  const { nodes, edges } = data;

  return (
    <div className="h-[calc(100vh-250px)] bg-[#2b2b2b] rounded-md shadow-sm border border-slate-700 overflow-hidden relative">
      <TransformWrapper initialScale={1} centerOnInit minScale={0.2} maxScale={8} wheel={{ step: 0.1 }}>
        {({ zoomIn, zoomOut, resetTransform }) => (
          <React.Fragment>
            <div className="absolute top-4 right-4 z-10">
              <Space>
                <Button icon={<ReloadOutlined />} onClick={() => resetTransform()} />
                <Button icon={<ZoomInOutlined />} onClick={() => zoomIn()} />
                <Button icon={<ZoomOutOutlined />} onClick={() => zoomOut()} />
              </Space>
            </div>
            <TransformComponent
              wrapperClass="!w-full !h-full"
              contentClass="!w-full !h-full flex items-center justify-center"
            >
              <svg width="1200" height="900" viewBox="0 0 1200 900" className="bg-[#2b2b2b] select-none">
                {/* Edges */}
                {edges.map((edge, idx) => {
                  const source = nodes.find(n => n.id === edge.source);
                  const target = nodes.find(n => n.id === edge.target);
                  if (!source || !target) return null;
                  
                  const isDashed = edge.dashed;
                  
                  // 对于线路，它两端各有一个开关。我们把整条线画出来，但在两端各画一个小方块代表开关
                  const sourceSwitchDevice = ALL_DEVICES.find(d => d.id === edge.sourceSwitch);
                  const targetSwitchDevice = ALL_DEVICES.find(d => d.id === edge.targetSwitch);
                  
                  const sBound = bindings[edge.sourceSwitch];
                  const tBound = bindings[edge.targetSwitch];
                  
                  const sDeprecated = sBound && sBound.status === '已作废';
                  const tDeprecated = tBound && tBound.status === '已作废';

                  let x1 = source.x, y1 = source.y;
                  let x2 = target.x, y2 = target.y;

                  if (source.type === 'busbar') x1 = target.x;
                  if (target.type === 'busbar') x2 = source.x;

                  // 计算两端开关的位置（离节点距离 25 的位置）
                  const dx = x2 - x1;
                  const dy = y2 - y1;
                  const len = Math.sqrt(dx*dx + dy*dy);
                  
                  let sSwX = x1, sSwY = y1;
                  let tSwX = x2, tSwY = y2;
                  if (len > 0) {
                    sSwX = x1 + (dx / len) * 25;
                    sSwY = y1 + (dy / len) * 25;
                    tSwX = x2 - (dx / len) * 25;
                    tSwY = y2 - (dy / len) * 25;
                  }

                  return (
                    <g key={`edge-${idx}`}>
                      {/* 线路主体（不绑定定值，只做展示） */}
                      <line
                        x1={x1} y1={y1} x2={x2} y2={y2}
                        stroke={edge.color || '#005EB8'}
                        strokeWidth="1"
                        strokeDasharray={isDashed ? "5,5" : "none"}
                      />
                      {edge.value && (
                        <text
                          x={(source.x + target.x) / 2}
                          y={(source.y + target.y) / 2 - 8}
                          fill="#00ff00"
                          fontSize="12"
                          textAnchor="middle"
                        >
                          {edge.value}
                        </text>
                      )}
                      
                      {/* Source Switch */}
                      {sourceSwitchDevice && (
                        <g
                          onMouseEnter={(e) => onDeviceHover(e, sourceSwitchDevice)}
                          onMouseLeave={onDeviceLeave}
                          onClick={() => onDeviceClick(sourceSwitchDevice)}
                          className="cursor-pointer transition-opacity duration-150 hover:opacity-80"
                        >
                          <rect
                            x={sSwX - 6} y={sSwY - 6} width="12" height="12"
                            fill={!sBound ? '#ff4d4f' : (sDeprecated ? '#faad14' : '#000000')}
                            stroke={!sBound ? '#ff4d4f' : (sDeprecated ? '#faad14' : '#ffffff')}
                            strokeWidth="2"
                          />
                        </g>
                      )}
                      
                      {/* Target Switch */}
                      {targetSwitchDevice && (
                        <g
                          onMouseEnter={(e) => onDeviceHover(e, targetSwitchDevice)}
                          onMouseLeave={onDeviceLeave}
                          onClick={() => onDeviceClick(targetSwitchDevice)}
                          className="cursor-pointer transition-opacity duration-150 hover:opacity-80"
                        >
                          <rect
                            x={tSwX - 6} y={tSwY - 6} width="12" height="12"
                            fill={!tBound ? '#ff4d4f' : (tDeprecated ? '#faad14' : '#000000')}
                            stroke={!tBound ? '#ff4d4f' : (tDeprecated ? '#faad14' : '#ffffff')}
                            strokeWidth="2"
                          />
                        </g>
                      )}
                    </g>
                  );
                })}
                {/* Nodes */}
                {nodes.map(node => {
                  if (node.type === 'scada_panel') {
                    return (
                      <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
                        <rect width="220" height="340" fill="#2d3748" stroke="#4a5568" strokeWidth="2" rx="4" />
                        <rect width="220" height="40" fill="#00bcd4" rx="4" />
                        <text x="110" y="20" fill="#ffffff" fontSize="16" fontWeight="bold" textAnchor="middle" dominantBaseline="central">{node.label}</text>
                        {/* Mock table rows */}
                        {[...Array(10)].map((_, i) => (
                           <g key={i}>
                             <line x1="0" y1={40 + i*30} x2="220" y2={40 + i*30} stroke="#4a5568" />
                             <line x1="110" y1={40 + i*30} x2="110" y2={40 + (i+1)*30} stroke="#4a5568" />
                           </g>
                        ))}
                        <text x="55" y="55" fill="#ffffff" fontSize="12" textAnchor="middle" dominantBaseline="central">站端电压</text>
                        <text x="165" y="55" fill="#00ff00" fontSize="12" textAnchor="middle" dominantBaseline="central">237.8</text>
                        <text x="55" y="85" fill="#ffffff" fontSize="12" textAnchor="middle" dominantBaseline="central">全厂有功总加</text>
                        <text x="165" y="85" fill="#00ff00" fontSize="12" textAnchor="middle" dominantBaseline="central">252.85</text>
                        <text x="55" y="115" fill="#ffffff" fontSize="12" textAnchor="middle" dominantBaseline="central">I段直流控母电压</text>
                        <text x="165" y="115" fill="#00ff00" fontSize="12" textAnchor="middle" dominantBaseline="central">235.50</text>
                        <text x="55" y="145" fill="#ffffff" fontSize="12" textAnchor="middle" dominantBaseline="central">I段直流合母电压</text>
                        <text x="165" y="145" fill="#00ff00" fontSize="12" textAnchor="middle" dominantBaseline="central">245.80</text>
                        <text x="55" y="175" fill="#ffffff" fontSize="12" textAnchor="middle" dominantBaseline="central">II段直流控母电压</text>
                        <text x="165" y="175" fill="#00ff00" fontSize="12" textAnchor="middle" dominantBaseline="central">236.00</text>
                        <text x="55" y="205" fill="#ffffff" fontSize="12" textAnchor="middle" dominantBaseline="central">主变及母线潮流表</text>
                        <text x="165" y="205" fill="#00ff00" fontSize="12" textAnchor="middle" dominantBaseline="central">正常</text>
                        <text x="55" y="235" fill="#ffffff" fontSize="12" textAnchor="middle" dominantBaseline="central">110kV线路潮流表</text>
                        <text x="165" y="235" fill="#00ff00" fontSize="12" textAnchor="middle" dominantBaseline="central">正常</text>
                        <text x="55" y="265" fill="#ffffff" fontSize="12" textAnchor="middle" dominantBaseline="central">10kV线路潮流表</text>
                        <text x="165" y="265" fill="#00ff00" fontSize="12" textAnchor="middle" dominantBaseline="central">正常</text>
                        <rect x="0" y="300" width="220" height="40" fill="#8bc34a" rx="4" />
                        <text x="110" y="320" fill="#ffffff" fontSize="14" fontWeight="bold" textAnchor="middle" dominantBaseline="central">容抗器图</text>
                      </g>
                    );
                  }
                  if (node.type === 'feeder') {
                    return (
                      <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
                        <text x="0" y="-55" fill="#00ff00" fontSize="11" textAnchor="middle">{node.telemetry.p}</text>
                        <text x="0" y="-40" fill="#00ff00" fontSize="11" textAnchor="middle">{node.telemetry.q}</text>
                        <text x="0" y="-25" fill="#00ff00" fontSize="11" textAnchor="middle">{node.telemetry.i}</text>
                        <text x="0" y="-10" fill="#00ffff" fontSize="11" textAnchor="middle">{node.telemetry.u}</text>
                        <rect x="-15" y="0" width="30" height="40" fill="none" stroke="#ffffff" strokeWidth="1" strokeDasharray="2,2" />
                        <text x="0" y="20" fill="#ffffff" fontSize="12" textAnchor="middle" dominantBaseline="central">{node.label.split('').map((char, idx) => <tspan x="0" dy={idx === 0 ? 0 : 14} key={idx}>{char}</tspan>)}</text>
                      </g>
                    );
                  }
                  if (node.type === 'disconnector') {
                    const device = ALL_DEVICES.find(d => d.id === node.id);
                    const isBound = bindings[node.id];
                    const isDeprecated = isBound && isBound.status === '已作废';
                    const color = !isBound ? '#ff4d4f' : (isDeprecated ? '#faad14' : node.color || '#ffffff');
                    return (
                      <g 
                        key={node.id} 
                        transform={`translate(${node.x}, ${node.y})`}
                        onMouseEnter={(e) => onDeviceHover(e, device)}
                        onMouseLeave={onDeviceLeave}
                        onClick={() => onDeviceClick(device)}
                        className="cursor-pointer transition-all duration-300 hover:opacity-80"
                      >
                         <line x1="-8" y1="0" x2="-2" y2="0" stroke={color} strokeWidth="2" />
                         <line x1="2" y1="0" x2="8" y2="0" stroke={color} strokeWidth="2" />
                         <line x1="-2" y1="-6" x2="-2" y2="6" stroke={color} strokeWidth="2" />
                         <line x1="2" y1="-6" x2="2" y2="6" stroke={color} strokeWidth="2" />
                         <text x="12" y="0" fill="#ffffff" fontSize="10" dominantBaseline="central">{node.label}</text>
                      </g>
                    );
                  }
                  if (node.type === 'busbar') {
                    return (
                      <g key={node.id}>
                        <rect x={node.x - node.width/2} y={node.y - 2} width={node.width} height={4} fill={node.color} />
                        <text x={node.x - node.width/2 - 10} y={node.y} fill={node.color} textAnchor="end" dominantBaseline="central" fontSize="14" fontWeight="bold">{node.label}</text>
                      </g>
                    );
                  }
                  if (node.type === 'transformer') {
                    return (
                      <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
                        <circle cx="0" cy="-12" r="16" fill="none" stroke="#00ff00" strokeWidth="2" />
                        <circle cx="0" cy="12" r="16" fill="none" stroke="#00ff00" strokeWidth="2" />
                        {node.data && (
                          <g>
                            <rect x="-60" y="40" width="120" height="80" fill="none" stroke="#ffffff" strokeWidth="1" />
                            <line x1="-60" y1="60" x2="60" y2="60" stroke="#ffffff" strokeWidth="1" />
                            <line x1="-60" y1="80" x2="60" y2="80" stroke="#ffffff" strokeWidth="1" />
                            <line x1="-60" y1="100" x2="60" y2="100" stroke="#ffffff" strokeWidth="1" />
                            <line x1="0" y1="40" x2="0" y2="120" stroke="#ffffff" strokeWidth="1" />

                            <text x="-30" y="50" fill="#ffffff" fontSize="10" textAnchor="middle" dominantBaseline="central">{node.label}</text>
                            <text x="30" y="50" fill="#00ff00" fontSize="10" textAnchor="middle" dominantBaseline="central">{node.data.capacity}</text>
                            
                            <text x="-30" y="70" fill="#ffffff" fontSize="10" textAnchor="middle" dominantBaseline="central">主变档位</text>
                            <text x="30" y="70" fill="#00ff00" fontSize="10" textAnchor="middle" dominantBaseline="central">{node.data.tap}</text>

                            <text x="-30" y="90" fill="#ffffff" fontSize="10" textAnchor="middle" dominantBaseline="central">油面温度1</text>
                            <text x="30" y="90" fill="#00ff00" fontSize="10" textAnchor="middle" dominantBaseline="central">{node.data.temp1}</text>

                            <text x="-30" y="110" fill="#ffffff" fontSize="10" textAnchor="middle" dominantBaseline="central">绕组温度</text>
                            <text x="30" y="110" fill="#00ff00" fontSize="10" textAnchor="middle" dominantBaseline="central">{node.data.temp2}</text>
                          </g>
                        )}
                        {!node.data && <text x="25" y="0" fill="#00ff00" fontSize="12" dominantBaseline="central">{node.label}</text>}
                      </g>
                    );
                  }
                  if (node.type === 'breaker') {
                    const device = ALL_DEVICES.find(d => d.id === node.id);
                    const isBound = bindings[node.id];
                    const isDeprecated = isBound && isBound.status === '已作废';
                    const fill = !isBound ? '#ff4d4f' : (isDeprecated ? '#faad14' : node.color || '#000000');
                    const stroke = !isBound ? '#ff4d4f' : (isDeprecated ? '#faad14' : node.color || '#ffffff');
                    return (
                      <g 
                        key={node.id}
                        onMouseEnter={(e) => onDeviceHover(e, device)}
                        onMouseLeave={onDeviceLeave}
                        onClick={() => onDeviceClick(device)}
                        className="cursor-pointer transition-all duration-300 hover:opacity-80"
                      >
                        <rect x={node.x - 8} y={node.y - 8} width="16" height="16" fill={fill} stroke={stroke} strokeWidth="1" />
                        <text x={node.x + 15} y={node.y} fill="#ffffff" fontSize="12" dominantBaseline="central">{node.label}</text>
                      </g>
                    );
                  }
                  if (node.type === 'text') {
                    return <text key={node.id} x={node.x} y={node.y} fill="#ffffff" fontSize="12" textAnchor="middle" dominantBaseline="central">{node.label}</text>;
                  }

                  let width = 100, height = 26, stroke = '#ffffff';
                  if (node.type === '500kV') { width = 140; height = 36; stroke = '#ff0000'; }
                  else if (node.type === '220kV') { width = 120; height = 30; stroke = '#ff00ff'; }
                  else if (node.type === '35kV') { width = 80; height = 24; stroke = '#ffff00'; }

                  // 主变节点本身不再绑定定值，而是内部的开关
                  const switches = node.switches || [];

                  return (
                    <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
                      <rect
                        x={-width/2} y={-height/2} width={width} height={height}
                        fill="#000000" 
                        stroke={stroke} 
                        strokeWidth="2"
                        rx="4"
                      />
                      <text
                        x="0" y="0"
                        fill={node.type === '35kV' ? '#ffff00' : '#ffffff'}
                        fontSize={node.type === '500kV' ? "14" : "12"}
                        fontWeight="bold"
                        textAnchor="middle"
                        dominantBaseline="central"
                        className="pointer-events-none"
                      >
                        {node.label}
                      </text>
                      
                      {/* Node Switches */}
                      {switches.map((sw, i) => {
                        const swDevice = ALL_DEVICES.find(d => d.id === sw.id);
                        const isBound = bindings[sw.id];
                        const isDeprecated = isBound && isBound.status === '已作废';
                        
                        // 把厂站内部开关画在厂站框的上方
                        const swX = -width/2 + 20 + i * 16;
                        const swY = -height/2 - 10;

                        return (
                          <g
                            key={sw.id}
                            onMouseEnter={(e) => onDeviceHover(e, swDevice)}
                            onMouseLeave={onDeviceLeave}
                            onClick={() => onDeviceClick(swDevice)}
                            className="cursor-pointer transition-opacity duration-150 hover:opacity-80"
                          >
                            <rect
                              x={swX - 5} y={swY - 5} width="10" height="10"
                              fill={!isBound ? '#ff4d4f' : (isDeprecated ? '#faad14' : '#000000')}
                              stroke={!isBound ? '#ff4d4f' : (isDeprecated ? '#faad14' : '#ffffff')}
                              strokeWidth="2"
                            />
                          </g>
                        );
                      })}
                    </g>
                  );
                })}
              </svg>
            </TransformComponent>
          </React.Fragment>
        )}
      </TransformWrapper>
    </div>
  );
}

// --- Main Page Component ---
const VisualQuery = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState('admin');
  const [modes, setModes] = useState(INITIAL_MODES);
  const [currentMode, setCurrentMode] = useState('normal_pre_chaoyang');
  const [modeBindings, setModeBindings] = useState(INITIAL_BINDINGS);

  const [activeTab, setActiveTab] = useState('whole');
  const [countyKey, setCountyKey] = useState(BASICS.counties[0]?.key);
  const [stationKey, setStationKey] = useState(BASICS.stations[0]?.stations?.[0]?.key || null);

  const [hoverInfo, setHoverInfo] = useState(null);
  const [selectedDevice, setSelectedDevice] = useState(null);
  const [isDrawerVisible, setIsDrawerVisible] = useState(false);
  const [form] = Form.useForm();

  // 获取当前方式的绑定关系
  const currentBindings = useMemo(() => modeBindings[currentMode] || {}, [modeBindings, currentMode]);

  // 异常预警校验
  const { unboundCount, deprecatedCount } = useMemo(() => {
    let unbound = 0;
    let deprecated = 0;
    ALL_DEVICES.forEach(d => {
      const b = currentBindings[d.id];
      if (!b) unbound++;
      else if (b.status === '已作废') deprecated++;
    });
    return { unboundCount: unbound, deprecatedCount: deprecated };
  }, [currentBindings]);

  const handleDeviceHover = (e, device) => {
    if (!device) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setHoverInfo({
      device,
      x: rect.right + 10,
      y: rect.top - 20
    });
  };

  const handleDeviceLeave = () => setHoverInfo(null);
  const handleDeviceClick = (device) => {
    if (!device) return;
    setHoverInfo(null);
    setSelectedDevice(device);
  };

  const countySelected = useMemo(() => BASICS.counties.find(c => c.key === countyKey), [countyKey]);
  const stationSelected = useMemo(() => {
    if (!stationKey) return null;
    for (const group of BASICS.stations) {
      const st = group.stations.find(s => s.key === stationKey);
      if (st) return st;
    }
    return null;
  }, [stationKey]);

  const stationTreeData = useMemo(() => {
    return BASICS.stations.map(group => ({
      title: group.county,
      key: `county:${group.county}`,
      selectable: false,
      children: (group.stations || []).map(st => ({
        title: st.title,
        key: st.key,
        isLeaf: true
      }))
    }));
  }, []);

  return (
    <div className="h-full flex flex-col space-y-4 relative">
      {/* 顶部控制栏 */}
      <div className="bg-white p-4 rounded-md shadow-sm flex justify-between items-center">
        <Space size="large">
          <div className="flex items-center space-x-3">
            <span className="font-medium text-slate-700">运行方式:</span>
            <Select 
              value={currentMode} 
              onChange={setCurrentMode}
              className="w-64"
              options={modes.map(m => ({ label: m.name, value: m.id }))}
            />
          </div>
          {role === 'admin' && (
            <Button icon={<SettingOutlined />} onClick={() => setIsDrawerVisible(true)}>运行方式预设管理</Button>
          )}
        </Space>
        <div className="flex-1 px-6">
          <div className="text-xs text-slate-500 truncate">
            {modes.find(m => m.id === currentMode)?.desc}
          </div>
          <div className="text-xs text-slate-400 truncate">
            生效范围：{modes.find(m => m.id === currentMode)?.scope}
          </div>
        </div>
        <Space>
          <span className="text-sm text-slate-500">当前角色:</span>
          <Select value={role} onChange={setRole} options={ROLES} style={{ width: 240 }} />
        </Space>
      </div>

      {/* 异常校验预警 */}
      {(unboundCount > 0 || deprecatedCount > 0) && (
        <Alert
          message={
            <Space>
              <span className="font-bold">预警校验：</span>
              {unboundCount > 0 && <span>当前方式下存在 <span className="text-red-600 font-bold">{unboundCount}</span> 个设备未绑定定值单；</span>}
              {deprecatedCount > 0 && <span>当前方式下存在 <span className="text-orange-500 font-bold">{deprecatedCount}</span> 个设备绑定的定值单已作废；</span>}
              {role === 'admin' && <a onClick={() => setIsDrawerVisible(true)}>立即前往处理</a>}
            </Space>
          }
          type={deprecatedCount > 0 ? "warning" : "error"}
          showIcon
          className="shadow-sm"
        />
      )}

      {/* 主视图区 */}
      <div className="flex-1 bg-white rounded-md shadow-sm p-4 relative">
        <Tabs
          activeKey={activeTab}
          onChange={setActiveTab}
          items={[
            {
              key: 'whole',
              label: '巴中全网潮流图',
              children: <SvgDiagramCanvas title={BASICS.whole.title} dataKey={BASICS.whole.dataKey} bindings={currentBindings} onDeviceHover={handleDeviceHover} onDeviceLeave={handleDeviceLeave} onDeviceClick={handleDeviceClick} />
            },
            {
              key: 'county',
              label: '区县潮流图',
              children: (
                <div className="space-y-3">
                  <div className="bg-slate-50 p-2 rounded-md border border-slate-100">
                    <Space>
                      <span className="text-sm text-slate-700">选择区县:</span>
                      <Select value={countyKey} style={{ width: 220 }} onChange={setCountyKey} options={BASICS.counties.map(c => ({ label: c.title, value: c.key }))} />
                    </Space>
                  </div>
                  <SvgDiagramCanvas title={countySelected?.title} dataKey={countySelected?.dataKey} bindings={currentBindings} onDeviceHover={handleDeviceHover} onDeviceLeave={handleDeviceLeave} onDeviceClick={handleDeviceClick} />
                </div>
              )
            },
            {
              key: 'station',
              label: '厂站接线图',
              children: (
                <div className="grid grid-cols-12 gap-4">
                  <div className="col-span-3 bg-white rounded-md shadow-sm border border-slate-100 p-3 overflow-auto h-[calc(100vh-330px)]">
                    <Tree
                      treeData={stationTreeData}
                      selectedKeys={stationKey ? [stationKey] : []}
                      onSelect={keys => setStationKey(keys[0] || null)}
                    />
                  </div>
                  <div className="col-span-9">
                    <SvgDiagramCanvas title={stationSelected?.title} dataKey={stationSelected?.dataKey} bindings={currentBindings} onDeviceHover={handleDeviceHover} onDeviceLeave={handleDeviceLeave} onDeviceClick={handleDeviceClick} />
                  </div>
                </div>
              )
            }
          ]}
        />

        {/* 悬浮卡片 (绝对定位于屏幕) */}
        {hoverInfo && (
          <div 
            className="fixed z-50 bg-white/95 backdrop-blur shadow-2xl rounded-lg p-4 border border-slate-200 min-w-[280px] pointer-events-none transition-opacity duration-200"
            style={{ left: hoverInfo.x, top: hoverInfo.y }}
          >
            <div className="flex justify-between items-start">
              <div>
                <div className="font-bold text-slate-800 text-base">{hoverInfo.device.name}</div>
                <div className="text-xs text-slate-500 mt-1">{hoverInfo.device.station}</div>
              </div>
              {!currentBindings[hoverInfo.device.id] ? (
                <Badge status="error" text="未绑定" />
              ) : (
                <Badge status={currentBindings[hoverInfo.device.id].status === '已作废' ? 'warning' : 'success'} text={currentBindings[hoverInfo.device.id].status} />
              )}
            </div>
            
            <Divider className="my-3" />
            
            {!currentBindings[hoverInfo.device.id] ? (
              <div className="text-red-500 text-xs flex items-start space-x-1 bg-red-50 p-2 rounded">
                <ExclamationCircleOutlined className="mt-0.5" />
                <span>该设备当前运行方式下未绑定定值单，请先完成预设匹配。</span>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">定值单号:</span>
                  <span className="font-mono font-medium text-blue-600">{currentBindings[hoverInfo.device.id].code}</span>
                </div>
                <div className="bg-slate-50 p-2 rounded text-xs space-y-1">
                  <div className="text-slate-400 mb-1 scale-90 origin-left">核心定值项明细</div>
                  {Object.entries(currentBindings[hoverInfo.device.id].values).map(([k, v]) => (
                    <div key={k} className="flex justify-between">
                      <span className="text-slate-600">{k}:</span>
                      <span className="font-medium text-slate-800">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* 设备详情弹窗 */}
      <Modal
        title={
          <div className="flex items-center space-x-2">
            <InfoCircleOutlined className="text-blue-600" />
            <span>设备定值详情</span>
          </div>
        }
        open={!!selectedDevice}
        onCancel={() => setSelectedDevice(null)}
        width={800}
        footer={[
          <Button key="close" onClick={() => setSelectedDevice(null)}>关闭</Button>,
          <Button
            key="jump"
            type="primary"
            icon={<LinkOutlined />}
            disabled={!selectedDevice || !currentBindings[selectedDevice.id]}
            onClick={() => navigate('/list')}
          >
            前往定值单管理
          </Button>
        ]}
      >
        {selectedDevice && (
          <div className="space-y-4">
            <Descriptions bordered size="small" column={2}>
              <Descriptions.Item label="设备名称">{selectedDevice.name}</Descriptions.Item>
              <Descriptions.Item label="所属厂站">{selectedDevice.station}</Descriptions.Item>
              <Descriptions.Item label="当前运行方式">
                <Tag color="blue">{modes.find(m => m.id === currentMode)?.name}</Tag>
              </Descriptions.Item>
              <Descriptions.Item label="生效范围">
                {modes.find(m => m.id === currentMode)?.scope}
              </Descriptions.Item>
              <Descriptions.Item label="绑定定值单">
                <span className="font-mono font-medium text-blue-600">
                  {currentBindings[selectedDevice.id]?.code || '未绑定'}
                </span>
              </Descriptions.Item>
            </Descriptions>

            <div className="flex justify-end space-x-2">
               {(role === 'admin' || role === 'dispatcher') && currentBindings[selectedDevice.id] && (
                 <Button type="primary" onClick={() => {
                   form.setFieldsValue({
                     type: '单套',
                     reqCode: currentBindings[selectedDevice.id].code
                   });
                   setIsDispatchModalVisible(true);
                 }}>下发核对任务</Button>
               )}
            </div>

            {currentBindings[selectedDevice.id] ? (
              <Tabs 
                items={[
                  { 
                    key: 'detail', 
                    label: '全量定值明细', 
                    children: (
                      <Table 
                        size="small"
                        pagination={false}
                        bordered
                        dataSource={Object.entries(currentBindings[selectedDevice.id].values).map(([k, v], i) => ({ key: i, name: k, value: v }))}
                        columns={[
                          { title: '定值项', dataIndex: 'name', width: '40%' },
                          { title: '数值', dataIndex: 'value', className: 'font-mono text-blue-600' }
                        ]}
                      />
                    )
                  },
                  {
                    key: 'history',
                    label: <span className="flex items-center space-x-1"><HistoryOutlined /><span>历史版本对比</span></span>,
                    children: <Empty description="暂无历史变更记录" />
                  }
                ]}
              />
            ) : (
              <Empty description="未绑定定值单，无法查看定值明细" />
            )}
          </div>
        )}
      </Modal>

      {/* 运行方式预设管理抽屉 */}
      <Drawer
        title="运行方式与定值预设管理"
        width={800}
        onClose={() => setIsDrawerVisible(false)}
        open={isDrawerVisible}
        extra={
          <Space>
            <Button icon={<ImportOutlined />} onClick={() => message.info('请选择绑定关系模板文件后导入')}>批量导入绑定关系</Button>
            <Button type="primary" onClick={() => message.success('当前运行方式的绑定关系已保存（模拟）')}>保存更改</Button>
          </Space>
        }
      >
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <span className="font-bold text-base">运行方式列表</span>
            <Button size="small" type="dashed" icon={<PlusOutlined />} onClick={() => message.info('新增运行方式表单将在开发版接入')}>新增运行方式</Button>
          </div>
          <Table 
            size="small"
            dataSource={modes}
            rowKey="id"
            pagination={false}
            columns={[
              { title: '方式名称', dataIndex: 'name', width: 150 },
              { title: '生效范围', dataIndex: 'scope', width: 200 },
              { title: '备注说明', dataIndex: 'desc' },
              { title: '操作', width: 120, render: (_, record) => <Space><a className="text-blue-600" onClick={() => message.info(`编辑：${record.name}`)}>编辑</a><a className="text-red-600" onClick={() => message.warning('默认运行方式不可直接删除')}>删除</a></Space> }
            ]}
          />

          <Divider />

          <div className="flex items-center justify-between mb-4">
            <span className="font-bold text-base">当前方式设备绑定明细 ({modes.find(m=>m.id === currentMode)?.name})</span>
          </div>
          <Table 
            size="small"
            dataSource={ALL_DEVICES}
            rowKey="id"
            pagination={{ pageSize: 10 }}
            columns={[
              { title: '设备名称', dataIndex: 'name', width: 200 },
              { title: '类型', dataIndex: 'type', width: 100 },
              { 
                title: '关联定值单', 
                key: 'bind',
                render: (_, record) => {
                  const b = currentBindings[record.id];
                  if (b && b.status === '已作废') {
                    return <Select value={b.code} status="warning" className="w-full" options={[{label: b.code + ' (已作废)', value: b.code}]} />;
                  }
                  return (
                    <Select 
                      value={b?.code} 
                      placeholder="请选择定值单" 
                      status={!b ? 'error' : ''} 
                      className="w-full"
                      allowClear
                      options={[
                        {label: 'DZ-2024-001', value: 'DZ-2024-001'},
                        {label: 'DZ-2024-010', value: 'DZ-2024-010'},
                        {label: 'DZ-2024-101', value: 'DZ-2024-101'}
                      ]}
                    />
                  );
                }
              }
            ]}
          />
        </div>
      </Drawer>
    </div>
  );
};

export default VisualQuery;
