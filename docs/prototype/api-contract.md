## 接口契约（Draft）

本节用于前后端对齐接口形态与字段。路径仅为建议，可按网关/版本号规范调整。

### 约定

- 所有接口返回：`{ code: 0, message: "ok", data: ... }`
- 统一鉴权：Cookie Session 或 Bearer Token（待定）
- 统一权限：后端基于权限码校验 + 资源范围（厂站/区域）

---

## A. 定值单

### 1) 查询定值单列表

`GET /api/setting-sheets`

Query:
- `status`：`active|pending|deprecated`
- `company`、`station`、`voltageLevel[]`、`deviceType[]`
- `keyword`：编号/设备名称模糊搜索
- `dateFrom`、`dateTo`
- `page`、`pageSize`

Response `data`:
- `list: SettingSheet[]`
- `total: number`

### 2) 查询定值单详情

`GET /api/setting-sheets/:id`

Response `data`:
- `sheet: SettingSheet`
- `items: SettingItem[]`
- `attachments: { pdf?: FileRef }`

### 3) 新建/编辑/作废

- `POST /api/setting-sheets`
- `PUT /api/setting-sheets/:id`
- `POST /api/setting-sheets/:id/invalidate`

---

## B. 核对任务

### 1) 下发核对任务（单套/整站）

`POST /api/check-tasks`

Body:
```json
{
  "checkType": "单套",
  "targetSheetId": "uuid",
  "station": "220kV兴文站",
  "deadline": "2026-05-12T18:00:00+08:00",
  "requirement": "核对要求/备注"
}
```

规则：
- `checkType=整站` 必填 `station`
- `checkType=单套` 必填 `targetSheetId`

### 2) 查询任务列表

`GET /api/check-tasks`

Query:
- `status`：`待核对|待审核|已生效|已驳回`
- `station`（运维按辖区过滤）
- `dateFrom/dateTo`
- `page/pageSize`

### 3) 运维提交核对结果（提交审核）

`POST /api/check-tasks/:id/submit`

Body:
```json
{
  "result": "一致",
  "operatorName": "张三",
  "supervisorName": "李四",
  "diffNote": "",
  "attachments": [
    { "fileId": "file_1" },
    { "fileId": "file_2" }
  ]
}
```

规则：
- 必填：`operatorName`、`supervisorName`、`attachments`

### 4) 调度审核通过

`POST /api/check-tasks/:id/approve`

Body:
```json
{ "comment": "审核意见" }
```

### 5) 调度驳回重核

`POST /api/check-tasks/:id/reject`

Body:
```json
{ "rejectReason": "驳回原因" }
```

---

## C. 文件/附件

### 1) 上传文件

`POST /api/files`

Response `data`:
```json
{ "fileId": "file_xxx", "url": "https://..." }
```

---

## D. 站内信

### 1) 查询站内信

`GET /api/messages`

### 2) 标记已读

`POST /api/messages/:id/read`

---

## E. 接线图/运行方式（后续接入 SVG）

### 1) 获取运行方式列表

`GET /api/modes`

### 2) 获取某运行方式的“设备-定值单映射”

`GET /api/modes/:id/bindings`

Response `data`:
```json
{
  "modeId": "normal_pre_chaoyang",
  "bindings": {
    "deviceId": { "sheetId": "uuid", "sheetCode": "DZ-2026-001", "status": "生效中" }
  }
}
```

### 3) 获取厂站 SVG 图

`GET /api/stations/:stationId/diagram`

Response `data`:
- `svgText`：SVG 内容字符串（可直接 innerHTML 或作为 blob URL）
- 或 `svgUrl`：静态文件 URL

