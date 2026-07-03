import React, { useEffect, useMemo, useState } from 'react';
import { 
  Tabs, 
  Table, 
  Button, 
  Input, 
  Select, 
  DatePicker, 
  Tag, 
  Space, 
  Card,
  Row,
  Col,
  Tooltip,
  Modal,
  Descriptions,
  Badge,
  Upload,
  message,
  Form,
  Drawer,
  Radio,
  Divider
} from 'antd';
import { 
  PlusOutlined, 
  ImportOutlined, 
  ExportOutlined, 
  SearchOutlined,
  EyeOutlined,
  EditOutlined,
  DeleteOutlined,
  SyncOutlined,
  FileTextOutlined,
  FilePdfOutlined,
  UploadOutlined,
  CheckCircleOutlined,
  HistoryOutlined,
  InfoCircleOutlined
} from '@ant-design/icons';
import * as XLSX from 'xlsx';

const { RangePicker } = DatePicker;
const { Option } = Select;

const ROLES = [
  { value: 'admin', label: '调度值长/保护主管 (全量权限)' },
  { value: 'dispatcher', label: '当班调度员 (下发与审核)' },
  { value: 'operator', label: '运维/厂站人员 (接收与核对)' },
  { value: 'guest', label: '只读访客 (基础查询)' }
];

// --- Mock Check Tasks Data ---
const INITIAL_TASKS = [
  {
    id: 'T-2024-001',
    type: '单套',
    targetId: 'sw-201',
    targetName: '220kV兴文站 1号主变220kV侧开关',
    station: '220kV兴文站',
    model: 'RCS-978',
    status: '待核对',
    dispatcher: '张调度',
    dispatchTime: '2024-05-10 09:00',
    deadline: '2024-05-11 18:00',
    reqCode: 'DZ-2024-001',
    operator: null,
    supervisor: null,
    checkTime: null,
    result: null,
    files: []
  },
  {
    id: 'T-2024-002',
    type: '整站',
    targetId: 'bz500_station',
    targetName: '500kV巴中站 全站定值',
    station: '500kV巴中站',
    model: '多型号',
    status: '待审核',
    dispatcher: '李调度',
    dispatchTime: '2024-05-09 10:00',
    deadline: '2024-05-12 18:00',
    reqCode: '多份单据',
    operator: '王运维',
    supervisor: '赵监护',
    checkTime: '2024-05-10 14:30',
    result: '一致',
    files: [{ name: '巴中站现场定值单扫描件.pdf', url: '#' }]
  },
  {
    id: 'T-2024-003',
    type: '单套',
    targetId: 'sw-line-xw-cc-1',
    targetName: '220kV兴文站 兴草线220kV开关',
    station: '220kV兴文站',
    model: 'PSL-603',
    status: '已驳回',
    dispatcher: '张调度',
    dispatchTime: '2024-05-08 08:00',
    deadline: '2024-05-10 18:00',
    reqCode: 'DZ-2024-011',
    operator: '孙运维',
    supervisor: '周监护',
    checkTime: '2024-05-09 16:00',
    result: '不一致',
    rejectReason: '扫描件不清晰，请重新上传。',
    files: [{ name: '兴草线定值模糊版.jpg', url: '#' }]
  }
];

// Mock Data
const mockData = Array.from({ length: 50 }, (_, i) => ({
  id: `DZ-${1000 + i}`,
  key: i,
  code: `龙台巴中地调继字110240621第${i + 1}号`,
  deviceName: i % 3 === 0 ? `110kV文龙一线` : i % 3 === 1 ? `${i}号主变` : `110kV ${i}开关`,
  voltageLevel: i % 2 === 0 ? '110kV' : '35kV',
  station: '龙台站',
  company: '国网巴中供电公司',
  reason: i % 2 === 0 ? '因文龙一线、文玉I回线路迁改后对保护定值重新校核' : '配合站外开关定值调整',
  deviceType: i % 3 === 0 ? '线路保护' : i % 3 === 1 ? '主变保护' : '开关保护',
  effectiveDate: '2024-06-21',
  expiryDate: i % 5 === 0 ? '2024-06-30' : '-',
  status: i % 5 === 0 ? '已作废' : i < 5 ? '待生效' : '生效中',
  operator: '王小明',
  auditor: '李华',
  approver: '张建国',
  relayDevice: 'WXH-813BG1',
  switchCode: '154',
  dispatchName: '110kV文龙一线线路保护装置',
  mmiVersion: 'MMI: 1.310 / PRO: 1.01',
  checksum: 'MMI: 50C9 / PRO: 7414',
  ctRatio: '800/5A',
  ptRatio: '110/0.1 kV',
  pdfFile: i % 2 === 0 ? `${`龙台巴中地调继字110240621第${i + 1}号${i % 3 === 0 ? '文龙一线154(1区)' : '龙铁线152'}`}.pdf` : null,
  settings: [
    { seq: '1', name: '设备参数定值', value: '' },
    { seq: '1.1', name: '定值区号', value: '2' },
    { seq: '1.2', name: '被保护设备', value: '文龙一线' },
    { seq: '1.3', name: 'CT一次额定值', value: '800A' },
    { seq: '1.4', name: 'CT二次额定值', value: '5A' },
    { seq: '1.5', name: 'PT一次额定值', value: '110kV' },
    { seq: '1.6', name: '通道类型', value: '专用光纤' },
    { seq: '2', name: '保护定值', value: '' },
    { seq: '2.1', name: '变化量启动电流定值', value: '1.25A' },
    { seq: '2.2', name: '零序启动电流定值', value: '0.75A' },
    { seq: '2.3', name: '差动动作电流定值', value: '1.88A' },
    { seq: '2.4', name: 'CT断线差流定值', value: '100A' },
    { seq: '2.5', name: '本侧识别码', value: '15461' },
    { seq: '2.6', name: '对侧识别码', value: '16154' },
    { seq: '2.7', name: '线路正序阻抗定值', value: '2.99 Ω' },
    { seq: '2.8', name: '线路正序阻抗灵敏角', value: '72°' },
    { seq: '2.9', name: '线路零序阻抗定值', value: '8.2 Ω' },
    { seq: '2.10', name: '线路零序阻抗灵敏角', value: '73°' },
    { seq: '2.11', name: '线路总长度', value: '44.14kM' },
    { seq: '3', name: '保护装置功能控制字', value: '' },
    { seq: '3.1', name: '纵联差动保护', value: '0' },
    { seq: '3.2', name: 'CT断线闭锁差动', value: '0' },
    { seq: '3.3', name: '通信内时钟', value: '1' },
  ],
  remarks: [
    '1、零功方向：110kV母线指向110kV线路；',
    '2、本套定值在由龙台站通过110kV文龙一线带兴文站110kV旁母后再通过文家线供谢家站负荷方式下使用，在该种方式下谢家站侧主变中低侧分列运行；',
    '3、因文龙一线线路参数发生变化而改定值。',
    '4、该文龙一线参数算的是原文龙一线及文家线两条线路的参数。',
    '5、该方式差动保护退出；',
    '6、因零序电流III段保护躲不过变压器其他侧故障产生的不平衡电流，距离II段按躲主变他侧故障整定；',
    '7、原“龙台巴中地调继字110230315第7号”定值作废；',
    '8、该保护装置中测控部分定值及SV、GOOSE压板由运行人员自行整定，保护专业在此不作要求。'
  ]
}));

const SettingList = () => {
  const [role, setRole] = useState('admin');
  const [settingData, setSettingData] = useState(mockData);
  const [activeTab, setActiveTab] = useState('active');
  const [isDetailVisible, setIsDetailVisible] = useState(false);
  const [currentSetting, setCurrentSetting] = useState(null);
  const [isAddVisible, setIsAddVisible] = useState(false);
  const [form] = Form.useForm();
  const [checkForm] = Form.useForm();
  
  // 核对任务相关状态
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [isCheckDrawerVisible, setIsCheckDrawerVisible] = useState(false);
  const [isDispatchModalVisible, setIsDispatchModalVisible] = useState(false);
  const [isCheckModalVisible, setIsCheckModalVisible] = useState(false);
  const [isAuditModalVisible, setIsAuditModalVisible] = useState(false);
  const [currentTask, setCurrentTask] = useState(null);

  const stationOptions = useMemo(() => {
    const stations = Array.from(new Set(settingData.map(d => d.station))).filter(Boolean);
    return stations.map(s => ({ label: s, value: s }));
  }, [settingData]);

  const isAdmin = role === 'admin';
  const canDispatch = role === 'admin' || role === 'dispatcher';
  const canEditSetting = role === 'admin';
  const canExport = role === 'admin' || role === 'dispatcher';
  const operatorStationScope = ['龙台站', '220kV兴文站'];

  useEffect(() => {
    if (role === 'guest') setActiveTab('active');
  }, [role]);

  // 筛选状态
  const [filters, setFilters] = useState({
    company: undefined,
    station: undefined,
    voltageLevel: [],
    deviceType: [],
    dateRange: null,
    searchText: ''
  });

  // 处理筛选变更
  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  // 重置筛选
  const handleReset = () => {
    setFilters({
      company: undefined,
      station: undefined,
      voltageLevel: [],
      deviceType: [],
      dateRange: null,
      searchText: ''
    });
  };

  // 导出列表为 Excel
  const handleExportList = () => {
    const exportData = filteredData.map((item, index) => ({
      '序号': index + 1,
      '定值单编号': item.code,
      '设备名称': item.deviceName,
      '电压等级': item.voltageLevel,
      '所属厂站': item.station,
      '所属单位': item.company,
      '保护定值单更换及启用原因': item.reason,
      '设备类型': item.deviceType,
      '生效日期': item.effectiveDate,
      '作废日期': item.expiryDate,
      '状态': item.status,
      '整定人': item.operator,
      '审核人': item.auditor,
      '批准人': item.approver,
    }));

    const ws = XLSX.utils.json_to_sheet(exportData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "定值单列表");
    XLSX.writeFile(wb, `巴中地调定值单列表_${new Date().getTime()}.xlsx`);
  };

  // 导出详情为 Excel
  const handleExportDetail = () => {
    if (!currentSetting) return;

    // 1. 基础信息表
    const baseInfo = [
      { '字段': '设备名称', '内容': currentSetting.deviceName },
      { '字段': '定值单编号', '内容': currentSetting.code },
      { '字段': '电压等级', '内容': currentSetting.voltageLevel },
      { '字段': '所属厂站', '内容': currentSetting.station },
      { '字段': '保护装置', '内容': currentSetting.relayDevice },
      { '字段': '生效日期', '内容': currentSetting.effectiveDate },
      { '字段': '状态', '内容': currentSetting.status },
    ];

    // 2. 定值项明细表
    const settingsInfo = currentSetting.settings.map(s => ({
      '定值名称': s.name,
      '符号': s.symbol,
      '数值': s.value,
      '单位': s.unit
    }));

    const wb = XLSX.utils.book_new();
    const wsBase = XLSX.utils.json_to_sheet(baseInfo);
    const wsSettings = XLSX.utils.json_to_sheet(settingsInfo);

    XLSX.utils.book_append_sheet(wb, wsBase, "基础信息");
    XLSX.utils.book_append_sheet(wb, wsSettings, "定值明细");
    XLSX.writeFile(wb, `定值单_${currentSetting.code}.xlsx`);
  };

  // --- 核对工作流方法 ---
  const handleDispatchSubmit = () => {
    const type = checkForm.getFieldValue('type');
    const fields = ['type', 'deadline'];
    if (type === '整站') fields.push('station');
    checkForm.validateFields(fields).then(values => {
      const isStation = values.type === '整站';
      const station = isStation ? values.station : currentSetting?.station;
      const newTask = {
        id: `T-2024-00${tasks.length + 1}`,
        type: values.type,
        targetId: isStation ? `station:${station}` : (currentSetting ? currentSetting.id : 'single'),
        targetName: isStation ? `${station} 全站定值` : (currentSetting ? currentSetting.deviceName : '单套定值'),
        station: station || '-',
        model: isStation ? '多型号' : (currentSetting ? currentSetting.relayDevice : '未知'),
        status: '待核对',
        dispatcher: '当前调度',
        dispatchTime: new Date().toLocaleString(),
        deadline: values.deadline ? values.deadline.format('YYYY-MM-DD HH:mm') : '未指定',
        reqCode: isStation ? '多份单据' : (currentSetting ? currentSetting.code : '未知'),
        operator: null,
        supervisor: null,
        checkTime: null,
        result: null,
        files: []
      };
      setTasks([...tasks, newTask]);
      setIsDispatchModalVisible(false);
      checkForm.resetFields();
      message.success('定值单核对任务已下发至厂站！');
    });
  };

  const handleCheckSubmit = () => {
    checkForm.validateFields(['result', 'operator', 'supervisor', 'upload', 'diffNote']).then(values => {
      const updatedTasks = tasks.map(t => {
        if (t.id === currentTask.id) {
          return {
            ...t,
            status: '待审核',
            operator: values.operator,
            supervisor: values.supervisor,
            result: values.result,
            diffNote: values.diffNote || null,
            checkTime: new Date().toLocaleString(),
            files: values.upload ? values.upload.fileList.map(f => ({ name: f.name, url: '#' })) : []
          };
        }
        return t;
      });
      setTasks(updatedTasks);
      setIsCheckModalVisible(false);
      checkForm.resetFields();
      message.success('核对结果已提交，等待调度审核！');
    });
  };

  const handleAuditSubmit = async (pass) => {
    let values = checkForm.getFieldsValue();
    if (!pass) {
      try {
        values = await checkForm.validateFields(['rejectReason']);
      } catch {
        return;
      }
    }
      const updatedTasks = tasks.map(t => {
        if (t.id === currentTask.id) {
          return {
            ...t,
            status: pass ? '已生效' : '已驳回',
            auditTime: new Date().toLocaleString(),
            rejectReason: pass ? null : values.rejectReason
          };
        }
        return t;
      });
      setTasks(updatedTasks);
      if (pass && currentTask?.type === '单套') {
        setSettingData(items => items.map(item => (
          item.code === currentTask.reqCode ? { ...item, status: '生效中' } : item
        )));
      }
      setIsAuditModalVisible(false);
      checkForm.resetFields();
      message.success(`审核已${pass ? '通过' : '驳回'}！`);
  };

  const columns = [
    { title: '序号', dataIndex: 'key', width: 60, render: (t) => t + 1 },
    { title: '定值单编号', dataIndex: 'code', width: 220 },
    { title: '所属单位', dataIndex: 'company', width: 150 },
    { title: '厂站名称', dataIndex: 'station', width: 100 },
    { title: '保护定值单更换及启用原因', dataIndex: 'reason', width: 300, ellipsis: true },
    { title: '编制人', dataIndex: 'operator', width: 80 },
    { title: '设备名称', dataIndex: 'deviceName', width: 150 },
    { title: '电压等级', dataIndex: 'voltageLevel', width: 100 },
    { title: '生效日期', dataIndex: 'effectiveDate', width: 120 },
    { 
      title: 'PDF附件', 
      dataIndex: 'pdfFile', 
      width: 250,
      render: (pdfFile) => pdfFile ? (
        <a className="flex items-center space-x-1 text-blue-600 hover:text-blue-800" onClick={(e) => { e.stopPropagation(); message.info('正在打开PDF预览...'); }}>
          <FilePdfOutlined className="text-red-500" />
          <span className="truncate w-48 block" title={pdfFile}>{pdfFile}</span>
        </a>
      ) : (
        <span className="text-gray-400">未上传</span>
      )
    },
    { 
      title: '状态', 
      dataIndex: 'status', 
      width: 100,
      render: (status) => {
        const colors = {
          '生效中': 'success',
          '已作废': 'default',
          '待生效': 'orange'
        };
        return <Badge status={colors[status]} text={status} />;
      }
    },
    { 
      title: '操作', 
      key: 'action', 
      fixed: 'right', 
      width: 180,
      render: (_, record) => (
        <Space size="middle">
          <Button 
            type="link" 
            size="small" 
            icon={<EyeOutlined />} 
            onClick={() => {
              setCurrentSetting(record);
              setIsDetailVisible(true);
            }}
          >
            详情
          </Button>
          {canDispatch && (
            <Button 
              type="link" 
              size="small" 
              onClick={() => {
                setCurrentSetting(record);
                checkForm.setFieldsValue({
                  type: '单套',
                  station: record.station,
                  reqCode: record.code
                });
                setIsDispatchModalVisible(true);
              }}
            >
              下发核对
            </Button>
          )}
          {canEditSetting && (
            <Upload 
              showUploadList={false} 
              customRequest={() => message.success(`${record.code} PDF附件上传成功！(模拟)`)}
            >
              <Button type="link" size="small" icon={<UploadOutlined />}>上传PDF</Button>
            </Upload>
          )}
        </Space>
      ),
    },
  ];

  const filteredData = settingData.filter(item => {
    if (role === 'operator' && !operatorStationScope.includes(item.station)) return false;
    // 1. Tab 状态筛选
    if (activeTab === 'active' && item.status !== '生效中') return false;
    if (activeTab === 'obsolete' && item.status !== '已作废') return false;
    if (activeTab === 'pending' && item.status !== '待生效') return false;

    // 2. 所属单位筛选
    if (filters.company && item.company !== filters.company) return false;

    // 3. 所属厂站筛选
    if (filters.station && item.station !== filters.station) return false;

    // 4. 电压等级筛选 (多选)
    if (filters.voltageLevel && filters.voltageLevel.length > 0) {
      if (!filters.voltageLevel.includes(item.voltageLevel)) return false;
    }

    // 5. 设备类型筛选 (多选)
    if (filters.deviceType && filters.deviceType.length > 0) {
      if (!filters.deviceType.includes(item.deviceType)) return false;
    }

    // 6. 生效日期范围筛选
    if (filters.dateRange && filters.dateRange.length === 2) {
      const itemDate = new Date(item.effectiveDate).getTime();
      const startDate = filters.dateRange[0].startOf('day').valueOf();
      const endDate = filters.dateRange[1].endOf('day').valueOf();
      if (itemDate < startDate || itemDate > endDate) return false;
    }

    // 7. 全局检索 (编号 / 设备名称)
    if (filters.searchText) {
      const searchLower = filters.searchText.toLowerCase();
      const matchCode = item.code.toLowerCase().includes(searchLower);
      const matchName = item.deviceName.toLowerCase().includes(searchLower);
      if (!matchCode && !matchName) return false;
    }

    return true;
  });

  const visibleTasks = tasks.filter(task => (
    role !== 'operator' || operatorStationScope.includes(task.station)
  ));

  return (
    <div className="space-y-4">
      {/* Tab and Action Buttons */}
      <div className="bg-white p-4 rounded-md shadow-sm border border-slate-100 flex flex-col xl:flex-row justify-between items-start xl:items-center space-y-4 xl:space-y-0">
        <Tabs 
          activeKey={activeTab} 
          onChange={setActiveTab}
          className="w-full xl:w-auto"
          items={[
            { key: 'active', label: '生效中定值单' },
            ...(role === 'guest' ? [] : [
              { key: 'obsolete', label: '已作废定值单' },
              { key: 'pending', label: '待生效定值单' },
            ]),
          ]}
          style={{ marginBottom: -16 }}
        />
        <Space wrap className="w-full xl:w-auto justify-start xl:justify-end">
          {canEditSetting && <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsAddVisible(true)}>新建定值单</Button>}
          {canExport && <Button icon={<ExportOutlined />} onClick={handleExportList}>导出</Button>}
          {isAdmin && <Button icon={<SyncOutlined />} onClick={() => message.success('数据同步成功')}>同步</Button>}
          {(role === 'admin' || role === 'dispatcher' || role === 'operator') && (
            <Button icon={<CheckCircleOutlined />} type="primary" onClick={() => setIsCheckDrawerVisible(true)}>
              核对任务
              {tasks.filter(t => (role === 'operator' && (t.status === '待核对' || t.status === '已驳回')) || ((role === 'dispatcher' || role === 'admin') && t.status === '待审核')).length > 0 && (
                <Badge count={tasks.filter(t => (role === 'operator' && (t.status === '待核对' || t.status === '已驳回')) || ((role === 'dispatcher' || role === 'admin') && t.status === '待审核')).length} offset={[5, -5]} size="small" />
              )}
            </Button>
          )}
          <Select value={role} onChange={setRole} options={ROLES} style={{ width: 140 }} popupMatchSelectWidth={false} />
          <Input 
            placeholder="搜索编号/设备" 
            prefix={<SearchOutlined className="text-gray-400" />}
            style={{ width: 180 }}
            value={filters.searchText}
            onChange={(e) => handleFilterChange('searchText', e.target.value)}
            allowClear
          />
        </Space>
      </div>

      {/* Filter Section */}
      <Card size="small" className="shadow-sm border-none">
        <Row gutter={[16, 16]} align="middle">
          <Col span={6}>
            <div className="flex items-center space-x-2">
              <span className="text-gray-500 whitespace-nowrap">所属单位:</span>
              <Select 
                placeholder="请选择单位" 
                className="w-full" 
                allowClear
                showSearch
                value={filters.company}
                onChange={(val) => handleFilterChange('company', val)}
              >
                <Option value="国网巴中供电公司">国网巴中供电公司</Option>
                <Option value="国网巴州供电公司">国网巴州供电公司</Option>
                <Option value="国网恩阳供电公司">国网恩阳供电公司</Option>
                <Option value="国网南江供电公司">国网南江供电公司</Option>
                <Option value="国网平昌供电公司">国网平昌供电公司</Option>
                <Option value="国网通江供电公司">国网通江供电公司</Option>
              </Select>
            </div>
          </Col>
          <Col span={6}>
            <div className="flex items-center space-x-2">
              <span className="text-gray-500 whitespace-nowrap">所属厂站:</span>
              <Select 
                placeholder="请选择厂站" 
                className="w-full" 
                allowClear
                value={filters.station}
                onChange={(val) => handleFilterChange('station', val)}
              >
                <Option value="巴中变电站">巴中变电站</Option>
                <Option value="恩阳变电站">恩阳变电站</Option>
                <Option value="南江变电站">南江变电站</Option>
                <Option value="平昌变电站">平昌变电站</Option>
              </Select>
            </div>
          </Col>
          <Col span={6}>
            <div className="flex items-center space-x-2">
              <span className="text-gray-500 whitespace-nowrap">电压等级:</span>
              <Select 
                placeholder="多选" 
                mode="multiple" 
                className="w-full" 
                allowClear
                value={filters.voltageLevel}
                onChange={(val) => handleFilterChange('voltageLevel', val)}
                maxTagCount="responsive"
              >
                <Option value="110kV">110kV</Option>
                <Option value="35kV">35kV</Option>
                <Option value="10kV">10kV</Option>
              </Select>
            </div>
          </Col>
          <Col span={6}>
            <div className="flex items-center space-x-2">
              <span className="text-gray-500 whitespace-nowrap">设备类型:</span>
              <Select 
                placeholder="多选" 
                mode="multiple" 
                className="w-full" 
                allowClear
                value={filters.deviceType}
                onChange={(val) => handleFilterChange('deviceType', val)}
                maxTagCount="responsive"
              >
                <Option value="线路保护">线路保护</Option>
                <Option value="主变保护">主变保护</Option>
                <Option value="开关保护">开关保护</Option>
              </Select>
            </div>
          </Col>
          <Col span={8}>
            <div className="flex items-center space-x-2">
              <span className="text-gray-500 whitespace-nowrap">生效日期:</span>
              <RangePicker 
                className="w-full" 
                value={filters.dateRange}
                onChange={(dates) => handleFilterChange('dateRange', dates)}
              />
            </div>
          </Col>
          <Col span={16} className="text-right">
            <Space>
              <Button onClick={handleReset}>重置</Button>
            </Space>
          </Col>
        </Row>
      </Card>

      {/* Table Section */}
      <Card size="small" className="shadow-sm border-none p-0">
        <Table 
          columns={columns} 
          dataSource={filteredData} 
          pagination={{
            showQuickJumper: true,
            showSizeChanger: true,
            defaultPageSize: 10,
            showTotal: (total) => `共 ${total} 条数据`,
          }}
          scroll={{ x: 1200 }}
          size="middle"
        />
      </Card>

      {/* Detail Modal */}
      <Modal
        title={null}
        open={isDetailVisible}
        onCancel={() => setIsDetailVisible(false)}
        width={900}
        footer={[
          <Button key="close" onClick={() => setIsDetailVisible(false)}>关闭</Button>,
          <Button key="export" type="primary" icon={<ExportOutlined />} onClick={handleExportDetail}>导出 Excel</Button>,
          <Button key="print" type="primary" ghost>打印</Button>
        ]}
      >
        {currentSetting && (
          <div className="bg-white p-6" id="setting-sheet-print-area">
            
            {/* PDF Attachment Section */}
            <div className="mb-6 p-4 bg-blue-50 border border-blue-100 rounded-md flex justify-between items-center">
              <div className="flex items-center space-x-3">
                <FilePdfOutlined className="text-red-500 text-2xl" />
                <div>
                  <div className="font-bold text-slate-800">盖章版定值单 (PDF)</div>
                  <div className="text-sm text-slate-500">
                    {currentSetting.pdfFile ? currentSetting.pdfFile : '当前定值单尚未上传盖章版 PDF 附件'}
                  </div>
                </div>
              </div>
              <div>
                {currentSetting.pdfFile ? (
                  <Space>
                    <Button type="primary" ghost onClick={() => message.info('正在打开PDF预览...')}>预览附件</Button>
                    <Button onClick={() => message.success('开始下载...')}>下载</Button>
                  </Space>
                ) : (
                  <Upload showUploadList={false} customRequest={() => { message.success('上传成功！(模拟)'); setIsDetailVisible(false); }}>
                    <Button type="primary" icon={<UploadOutlined />}>上传 PDF</Button>
                  </Upload>
                )}
              </div>
            </div>

            {/* Header */}
            <div className="text-center mb-6 relative">
              <h2 className="text-2xl font-bold tracking-widest text-black mb-2">巴中供电公司继电保护定值单</h2>
              <div className="flex justify-between items-end text-sm text-black">
                <span>{currentSetting.effectiveDate}</span>
                <span>{currentSetting.code}</span>
              </div>
            </div>

            {/* Base Info Table */}
            <table className="w-full border-collapse border border-black text-sm mb-[-1px] text-black">
              <tbody>
                <tr>
                  <td className="border border-black p-2 bg-gray-50 font-bold w-24 text-center">厂站名称</td>
                  <td className="border border-black p-2 text-center">{currentSetting.station}</td>
                  <td className="border border-black p-2 bg-gray-50 font-bold w-24 text-center">设备名称</td>
                  <td className="border border-black p-2 text-center">{currentSetting.deviceName}</td>
                  <td className="border border-black p-2 bg-gray-50 font-bold w-24 text-center">开关编号</td>
                  <td className="border border-black p-2 text-center">{currentSetting.switchCode}</td>
                </tr>
                <tr>
                  <td className="border border-black p-2 bg-gray-50 font-bold text-center">保护型号</td>
                  <td className="border border-black p-2 text-center">{currentSetting.relayDevice}</td>
                  <td className="border border-black p-2 bg-gray-50 font-bold text-center">调度命名</td>
                  <td colSpan="3" className="border border-black p-2 text-center">{currentSetting.dispatchName}</td>
                </tr>
                <tr>
                  <td className="border border-black p-2 bg-gray-50 font-bold text-center">装置版本号</td>
                  <td colSpan="2" className="border border-black p-2 text-center font-mono whitespace-pre-wrap">{currentSetting.mmiVersion.replace(' / ', '\n')}</td>
                  <td className="border border-black p-2 bg-gray-50 font-bold text-center">校验码</td>
                  <td colSpan="2" className="border border-black p-2 text-center font-mono whitespace-pre-wrap">{currentSetting.checksum.replace(' / ', '\n')}</td>
                </tr>
                <tr>
                  <td className="border border-black p-2 bg-gray-50 font-bold text-center">CT变比</td>
                  <td colSpan="2" className="border border-black p-2 text-center">{currentSetting.ctRatio}</td>
                  <td className="border border-black p-2 bg-gray-50 font-bold text-center">PT变比</td>
                  <td colSpan="2" className="border border-black p-2 text-center">{currentSetting.ptRatio}</td>
                </tr>
              </tbody>
            </table>

            {/* Settings Table (Two Columns) */}
            <div className="flex border-l border-r border-black mb-[-1px]">
              <div className="w-1/2 border-r border-black">
                <table className="w-full border-collapse text-sm text-black">
                  <thead>
                    <tr className="bg-gray-50 border-b border-black">
                      <th className="border-r border-black p-1 w-16">序号</th>
                      <th className="border-r border-black p-1">名称</th>
                      <th className="p-1 w-24">定值</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentSetting.settings.slice(0, Math.ceil(currentSetting.settings.length / 2)).map((s, idx) => (
                      <tr key={idx} className="border-b border-black">
                        <td className="border-r border-black p-1 text-center">{s.seq}</td>
                        <td className={`border-r border-black p-1 ${s.value === '' ? 'font-bold' : ''}`}>{s.name}</td>
                        <td className="p-1 text-center font-mono bg-yellow-50">{s.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="w-1/2">
                <table className="w-full border-collapse text-sm text-black">
                  <thead>
                    <tr className="bg-gray-50 border-b border-black">
                      <th className="border-r border-black p-1 w-16">序号</th>
                      <th className="border-r border-black p-1">名称</th>
                      <th className="p-1 w-24">定值</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentSetting.settings.slice(Math.ceil(currentSetting.settings.length / 2)).map((s, idx) => (
                      <tr key={idx} className="border-b border-black">
                        <td className="border-r border-black p-1 text-center">{s.seq}</td>
                        <td className={`border-r border-black p-1 ${s.value === '' ? 'font-bold' : ''}`}>{s.name}</td>
                        <td className="p-1 text-center font-mono bg-yellow-50">{s.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Remarks Section */}
            <div className="border border-black min-h-[200px] flex text-sm text-black">
              <div className="w-16 border-r border-black p-2 flex items-center justify-center font-bold">备注</div>
              <div className="p-4 flex-1 leading-relaxed">
                {currentSetting.remarks.map((remark, idx) => (
                  <div key={idx}>{remark}</div>
                ))}
              </div>
            </div>

            {/* Signatures */}
            <table className="w-full border-collapse border border-black border-t-0 text-sm text-black">
              <tbody>
                <tr>
                  <td className="border-r border-black p-2 font-bold w-16 text-center">审核</td>
                  <td className="border-r border-black p-2 w-1/4"></td>
                  <td className="border-r border-black p-2 font-bold w-16 text-center">校核</td>
                  <td className="border-r border-black p-2 w-1/4"></td>
                  <td className="border-r border-black p-2 font-bold w-16 text-center">计算</td>
                  <td className="p-2 w-1/4"></td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </Modal>

      {/* 定值单核对任务管理抽屉 */}
      <Drawer
        title="定值单核对任务管理"
        width={900}
        onClose={() => setIsCheckDrawerVisible(false)}
        open={isCheckDrawerVisible}
        extra={
          <Space>
            {(role === 'admin' || role === 'dispatcher') && (
              <Button type="primary" icon={<PlusOutlined />} onClick={() => {
                setCurrentSetting(null);
                checkForm.setFieldsValue({ type: '整站', station: undefined });
                setIsDispatchModalVisible(true);
              }}>批量下发整站任务</Button>
            )}
          </Space>
        }
      >
        <Table 
        dataSource={visibleTasks}
          rowKey="id"
          columns={[
            { title: '任务编号', dataIndex: 'id', width: 100 },
            { title: '核对类型', dataIndex: 'type', width: 80, render: t => <Tag color={t === '整站' ? 'purple' : 'blue'}>{t}</Tag> },
            { title: '设备/厂站', dataIndex: 'targetName', ellipsis: true },
            { title: '状态', dataIndex: 'status', width: 100, render: s => {
              const colorMap = { '待核对': 'warning', '待审核': 'processing', '已生效': 'success', '已驳回': 'error' };
              return <Badge status={colorMap[s]} text={s} />;
            }},
            { title: '下发时间', dataIndex: 'dispatchTime', width: 150 },
            { title: '截止时间', dataIndex: 'deadline', width: 150 },
            { title: '操作', width: 120, render: (_, record) => (
              <Space>
                {role === 'operator' && (record.status === '待核对' || record.status === '已驳回') && (
                  <a className="text-blue-600" onClick={() => { setCurrentTask(record); setIsCheckModalVisible(true); }}>执行核对</a>
                )}
                {(role === 'admin' || role === 'dispatcher') && record.status === '待审核' && (
                  <a className="text-blue-600" onClick={() => { setCurrentTask(record); setIsAuditModalVisible(true); }}>审核</a>
                )}
                <a className="text-slate-500">查看</a>
              </Space>
            )}
          ]}
        />
      </Drawer>

      {/* 下发核对任务弹窗 */}
      <Modal
        title="下发定值单核对任务"
        open={isDispatchModalVisible}
        onCancel={() => setIsDispatchModalVisible(false)}
        onOk={handleDispatchSubmit}
        okText="下发任务"
      >
        <Form form={checkForm} layout="vertical">
          <Form.Item name="type" label="核对类型" rules={[{ required: true }]}>
            <Radio.Group>
              <Radio value="单套">单套核对</Radio>
              <Radio value="整站">整站核对</Radio>
            </Radio.Group>
          </Form.Item>
          <Form.Item shouldUpdate={(prev, cur) => prev.type !== cur.type} noStyle>
            {({ getFieldValue }) => {
              if (getFieldValue('type') !== '整站') return null;
              return (
                <Form.Item name="station" label="选择厂站" rules={[{ required: true, message: '请选择要核对的厂站' }]}>
                  <Select
                    placeholder="请选择厂站"
                    options={stationOptions}
                    showSearch
                    optionFilterProp="label"
                  />
                </Form.Item>
              );
            }}
          </Form.Item>
          <Form.Item name="deadline" label="截止时间" rules={[{ required: true }]}>
            <DatePicker showTime className="w-full" />
          </Form.Item>
          <Form.Item name="remark" label="核对要求/备注">
            <Input.TextArea rows={3} placeholder="请输入核对注意事项..." />
          </Form.Item>
        </Form>
      </Modal>

      {/* 执行核对弹窗 (运维端) */}
      <Modal
        title="执行定值单核对"
        open={isCheckModalVisible}
        onCancel={() => setIsCheckModalVisible(false)}
        onOk={handleCheckSubmit}
        okText="提交审核"
      >
        {currentTask && (
          <Form form={checkForm} layout="vertical">
            <div className="bg-slate-50 p-3 rounded mb-4 text-sm">
              <div><strong>核对设备：</strong>{currentTask.targetName}</div>
              <div><strong>定值单号：</strong>{currentTask.reqCode}</div>
              {currentTask.rejectReason && (
                <div className="text-red-500 mt-2"><strong>驳回原因：</strong>{currentTask.rejectReason}</div>
              )}
            </div>
            
            <Form.Item name="result" label="核对结果" rules={[{ required: true }]}>
              <Radio.Group>
                <Radio value="一致">全部一致</Radio>
                <Radio value="存在差异">存在差异</Radio>
              </Radio.Group>
            </Form.Item>
            
            <div className="flex space-x-4">
              <Form.Item name="operator" label="操作人" className="flex-1" rules={[{ required: true, message: '必须填写操作人' }]}>
                <Input placeholder="现场操作人姓名" />
              </Form.Item>
              <Form.Item
                name="supervisor"
                label="监护人"
                className="flex-1"
                dependencies={['operator']}
                rules={[
                  { required: true, message: '必须填写监护人（双人操作）' },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (!value || value !== getFieldValue('operator')) return Promise.resolve();
                      return Promise.reject(new Error('操作人和监护人不能为同一人'));
                    }
                  })
                ]}
              >
                <Input placeholder="现场监护人姓名" />
              </Form.Item>
            </div>
            
            <Form.Item name="upload" label="上传现场定值单照片/扫描件" rules={[{ required: true, message: '必须上传附件' }]}>
               <Upload maxCount={3} beforeUpload={() => false}>
                 <Button icon={<UploadOutlined />}>选择文件</Button>
               </Upload>
            </Form.Item>
            
            <Form.Item noStyle shouldUpdate={(prev, cur) => prev.result !== cur.result}>
              {({ getFieldValue }) => (
                <Form.Item
                  name="diffNote"
                  label="差异说明"
                  rules={[{
                    required: getFieldValue('result') === '存在差异',
                    message: '核对结果存在差异时必须填写差异说明'
                  }]}
                >
                  <Input.TextArea rows={2} placeholder="请说明差异项、现场值和建议处理方式" />
                </Form.Item>
              )}
            </Form.Item>
          </Form>
        )}
      </Modal>

      {/* 调度审核弹窗 */}
      <Modal
        title="审核定值单核对结果"
        open={isAuditModalVisible}
        onCancel={() => setIsAuditModalVisible(false)}
        footer={[
          <Button key="reject" danger onClick={() => handleAuditSubmit(false)}>驳回重核</Button>,
          <Button key="pass" type="primary" onClick={() => handleAuditSubmit(true)}>审核通过</Button>
        ]}
      >
        {currentTask && (
          <div className="space-y-4">
            <Descriptions bordered size="small" column={2}>
              <Descriptions.Item label="核对设备" span={2}>{currentTask.targetName}</Descriptions.Item>
              <Descriptions.Item label="操作人">{currentTask.operator}</Descriptions.Item>
              <Descriptions.Item label="监护人">{currentTask.supervisor}</Descriptions.Item>
              <Descriptions.Item label="核对时间">{currentTask.checkTime}</Descriptions.Item>
              <Descriptions.Item label="核对结果">
                <span className={currentTask.result === '一致' ? 'text-green-600 font-bold' : 'text-red-600 font-bold'}>{currentTask.result}</span>
              </Descriptions.Item>
              {currentTask.diffNote && (
                <Descriptions.Item label="差异说明" span={2}>{currentTask.diffNote}</Descriptions.Item>
              )}
            </Descriptions>
            
            <div>
              <div className="font-bold mb-2">现场上传附件：</div>
              <div className="flex flex-col space-y-2">
                {currentTask.files.map((f, i) => (
                  <div key={i} className="flex items-center space-x-2 text-blue-600 cursor-pointer hover:underline">
                    <FileTextOutlined /> <span>{f.name}</span> <EyeOutlined className="text-slate-400" />
                  </div>
                ))}
              </div>
            </div>

            <Form form={checkForm} layout="vertical" className="mt-4 border-t pt-4">
              <Form.Item
                name="rejectReason"
                label="审核/驳回意见"
                rules={[{ required: true, message: '驳回重核时必须填写原因' }]}
              >
                <Input.TextArea rows={2} placeholder="如需驳回，请填写驳回原因..." />
              </Form.Item>
            </Form>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default SettingList;
