## 数据模型（建议）

本节用于后端落地：表结构、字段、约束与索引建议。字段名可按团队规范调整（snake_case/camelCase）。

### 1) 定值单 SettingSheet

| 字段 | 类型 | 说明 |
|---|---|---|
| id | string/uuid | 主键 |
| code | string | 定值单编号（唯一） |
| company | string | 所属单位 |
| station | string | 厂站名称 |
| device_name | string | 设备名称/间隔名称 |
| voltage_level | string | 110kV/35kV/10kV... |
| device_type | string | 线路保护/主变保护/开关保护... |
| relay_model | string | 装置型号 |
| effective_date | datetime | 生效日期 |
| status | enum | 待生效/生效中/已作废 |
| pdf_file_id | string | 盖章版PDF文件引用 |
| reason | text | 更换及启用原因 |
| created_by | string | 编制人 |
| created_at | datetime | 创建时间 |
| updated_at | datetime | 更新时间 |

### 2) 定值项 SettingItem

| 字段 | 类型 | 说明 |
|---|---|---|
| id | string/uuid | 主键 |
| sheet_id | string | 外键：SettingSheet.id |
| name | string | 定值名称 |
| symbol | string | 符号 |
| value | string/number | 数值（建议保留原始字符串 + 结构化数值） |
| unit | string | 单位 |
| remark | string | 备注 |

### 3) 核对任务 CheckTask

| 字段 | 类型 | 说明 |
|---|---|---|
| id | string/uuid | 主键 |
| task_no | string | 业务编号（可读） |
| check_type | enum | 单套 / 整站 |
| station | string | 整站核对必填 |
| target_sheet_id | string | 单套核对：关联定值单ID |
| target_device_name | string | 冗余：展示用 |
| relay_model | string | 装置型号（整站可为“多型号”） |
| dispatcher_id | string | 下发人 |
| dispatch_time | datetime | 下发时间 |
| deadline | datetime | 截止时间 |
| requirement | text | 核对要求/备注 |
| operator_name | string | 操作人（运维） |
| supervisor_name | string | 监护人（运维） |
| check_time | datetime | 核对时间 |
| result | enum | 一致 / 存在差异 |
| diff_note | text | 差异说明 |
| auditor_id | string | 审核人 |
| audit_time | datetime | 审核时间 |
| reject_reason | text | 驳回原因 |
| status | enum | 待核对/待审核/已生效/已驳回 |
| created_at | datetime | 创建时间 |
| updated_at | datetime | 更新时间 |

约束建议：
- `check_type=整站` 时 `station` 必填；`target_sheet_id` 可为空
- `status=待审核/已生效/已驳回` 时：`operator_name`、`supervisor_name`、`check_time` 必填
- `result=存在差异` 时：`diff_note` 建议必填（可选强制）

### 4) 核对附件 CheckAttachment

| 字段 | 类型 | 说明 |
|---|---|---|
| id | string/uuid | 主键 |
| task_id | string | 外键：CheckTask.id |
| file_id | string | 文件存储引用 |
| file_name | string | 文件名 |
| mime | string | 类型 |
| size | number | 大小 |
| uploaded_by | string | 上传人 |
| uploaded_at | datetime | 上传时间 |

### 5) 站内信 Message

| 字段 | 类型 | 说明 |
|---|---|---|
| id | string/uuid | 主键 |
| to_user_id | string | 接收人 |
| title | string | 标题 |
| content | text | 内容 |
| biz_type | string | 业务类型：核对/定值单... |
| biz_id | string | 业务ID：task_id 等 |
| read_at | datetime | 已读时间 |
| created_at | datetime | 创建时间 |

### 6) 权限与范围

- User
- Role
- Permission
- UserRole
- RolePermission
- UserStationScope（运维人员辖区/厂站范围）

