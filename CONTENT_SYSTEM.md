# YTA 内容系统

## 为什么这样设计

网站的“结构”与“内容”分开：
- `data/events.json`：活动数据
- `data/news.json`：新闻数据
- `js/content-system.js`：负责读取和显示
- `events.html` / `news.html`：页面框架
- `event-XX.html`：需要完整故事、照片和详细资料时使用的活动详情页

## 新增活动

推荐流程：
1. 在 `data/events.json` 增加一条活动记录。
2. 上传活动主图到 `assets/images/`。
3. 如果需要完整详情，再复制 `event-21.html` 为新的 `event-XX.html` 并替换内容。
4. 活动中心会自动出现新卡片。
5. 首页的“最近活动”也会自动读取数据。

## 新增新闻

只需在 `data/news.json` 增加一条记录，新闻页面会自动显示。

## 注意

当前是纯静态 HTML/CSS/JS 方案，适合 GitHub Pages。
如果未来活动数量明显增加，再升级为 CMS / 后端数据库，不需要推翻现有页面结构。
