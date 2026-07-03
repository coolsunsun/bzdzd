## 页面说明（按页面对齐）

### 1) 原型入口 `/prototype`

**目的**
- 给开发同学一个“从哪里开始点”的入口页，避免迷路

**交互**
- 入口按钮跳转到：定值单管理 / 接线图查询 / 主网架拓扑

**实现参考**
- [PrototypeHub.jsx](file:///Users/coolsunsun/Desktop/%E6%A1%8C%E9%9D%A2%20-%20%E8%8A%B1%E5%9B%AD%E7%9A%84MacBook%20Pro/workhard/bazhong/src/pages/PrototypeHub.jsx)
- 路由配置：[App.jsx](file:///Users/coolsunsun/Desktop/%E6%A1%8C%E9%9D%A2%20-%20%E8%8A%B1%E5%9B%AD%E7%9A%84MacBook%20Pro/workhard/bazhong/src/App.jsx)

---

### 2) 定值单管理 `/list`（别名 `/settings`）

**目的**
- 展示定值单列表与详情
- 承载“定值单核对任务”全流程：下发 → 核对 → 审核 → 生效/驳回

**核心区域**
- 顶部：标签页（生效中/已作废/待生效）+ 操作按钮（新建/导出/同步/核对任务）+ 角色切换 + 快速搜索
- 筛选区：所属单位、所属厂站、电压等级、设备类型、生效日期等
- 列表：定值单行操作（详情、下发核对）
- 详情弹窗：定值项、PDF附件、导出、打印（原型）
- 核对任务抽屉：任务列表、（调度）审核、（运维）执行核对
- 核对弹窗：
  - 下发：核对类型（单套/整站）+ 截止时间 + 备注；整站必须选择厂站
  - 执行：核对结果 + 操作人/监护人（强制双人）+ 附件上传 + 差异说明
  - 审核：通过/驳回（驳回需填写原因）

**权限点（原型内通过“角色下拉框”模拟）**
- 调度/主管：可下发、可审核
- 运维/厂站：可执行核对、提交审核
- 访客：只读（原型里可继续收紧：隐藏核对入口）

**实现参考**
- [SettingList.jsx](file:///Users/coolsunsun/Desktop/%E6%A1%8C%E9%9D%A2%20-%20%E8%8A%B1%E5%9B%AD%E7%9A%84MacBook%20Pro/workhard/bazhong/src/pages/SettingList.jsx)

---

### 3) 接线图可视化查询 `/visual`

**目的**
- 展示潮流/接线图（优先 SVG），并在图上完成定值查询（悬浮/点击）
- 演示“运行方式切换”对定值映射/预警的联动

**核心交互**
- 顶部：运行方式选择器（不同运行方式影响设备绑定状态/预警）
- 图：SVG 缩放/平移/复位
- 设备交互：
  - 悬浮卡片：设备名称/厂站/绑定定值单号/状态/核心定值
  - 点击弹窗：设备定值明细（原型）
  - 未绑定：设备标红，卡片提示“未绑定定值单”
- 站内图：参考成都 SCADA 风格（深色背景、母线、刀闸、开关、主变信息牌）

**实现参考**
- [VisualQuery.jsx](file:///Users/coolsunsun/Desktop/%E6%A1%8C%E9%9D%A2%20-%20%E8%8A%B1%E5%9B%AD%E7%9A%84MacBook%20Pro/workhard/bazhong/src/pages/VisualQuery.jsx)
- 图数据：[topologyData.js](file:///Users/coolsunsun/Desktop/%E6%A1%8C%E9%9D%A2%20-%20%E8%8A%B1%E5%9B%AD%E7%9A%84MacBook%20Pro/workhard/bazhong/src/data/topologyData.js)

---

### 4) 主网架拓扑图 `/topology`

**目的**
- 演示主网架拓扑概念（节点/边）
- 后续可承接：点击站点跳转至站内图/接线图

**实现参考**
- [GridTopology.jsx](file:///Users/coolsunsun/Desktop/%E6%A1%8C%E9%9D%A2%20-%20%E8%8A%B1%E5%9B%AD%E7%9A%84MacBook%20Pro/workhard/bazhong/src/pages/GridTopology.jsx)

