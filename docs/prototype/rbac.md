## 权限矩阵（RBAC）

### 角色

- 调度值长/继电保护主管（admin）
- 当班调度员（dispatcher）
- 运维/厂站人员（operator）
- 只读访客（guest）

### 权限项（建议落地为权限码）

**定值单**
- `setting.read_all` 查看定值单（含作废/待生效）
- `setting.read_effective_only` 仅查看生效中定值单
- `setting.create` 新建定值单
- `setting.update` 编辑定值单
- `setting.invalidate` 作废定值单
- `setting.export` 导出

**核对任务**
- `check.single.dispatch` 单套核对任务下发
- `check.station.dispatch` 整站核对任务下发
- `check.execute` 执行核对（提交审核申请）
- `check.audit.approve` 审核通过
- `check.audit.reject` 驳回重核
- `check.read_all` 查看所有核对任务
- `check.read_scope` 查看所辖厂站核对任务

**接线图/拓扑**
- `diagram.read` 查看潮流/接线图
- `diagram.query_setting` 图上查询定值
- `mode.manage` 运行方式增删改
- `mode.switch` 运行方式切换

**系统**
- `message.read` 站内信查看
- `message.send` 站内信发送
- `audit_log.read` 操作日志查看

### 角色 → 权限分配（本期需求）

| 角色 | 权限范围 |
|---|---|
| 调度值长/继保主管 | 全量：定值单新增/编辑/作废；运行方式预设管理；核对任务下发/审核/驳回；全量数据查看；日志查看；批量导入导出 |
| 当班调度员 | 以核对/审核为主：下发核对任务、审核核对结果、驳回；全量定值单查看；运行方式切换；接线图查询 |
| 运维/厂站人员 | 接收任务并执行核对：填写操作人/监护人、上传附件、提交审核；仅查看所辖厂站定值单状态/核对任务 |
| 只读访客 | 仅查看生效中定值单与基础查询，不允许下发/核对/审核 |

### 落地建议

- 角色（Role）与用户（User）解耦：`user_roles` 支持一人多角色
- 运维人员的“所辖厂站”通过组织/辖区配置实现：`user_station_scope`
- 权限判定链路：`user -> role -> permissions` + `resource scope`（厂站/区域）

