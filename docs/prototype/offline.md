## 离线原型打开方式（无需启动服务器）

### 方式一（推荐）：打开 dist/index.html

1. 解压离线包
2. 用 Chrome/Edge 打开 `dist/index.html`
3. 页面内入口（Hash 路由）：
   - `#/prototype`
   - `#/list`
   - `#/visual`
   - `#/topology`

### 如果仍然白屏

部分浏览器在 `file://` 下会限制 ESModule 脚本加载，因此离线包需要以非 module 的方式构建（本项目已改为 iife 构建）。

如果你仍遇到白屏，请优先确认：
- 打开的是 `dist/index.html`（不是项目根目录的 `index.html`）
- 解压后的目录结构完整（`dist/assets/` 存在）

