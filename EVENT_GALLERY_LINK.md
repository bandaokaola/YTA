# YTA 活动 ↔ 相册关联

现在 `events.json` 与 `gallery.json` 使用同一个 `eventId` 建立关系。

## 用户体验

活动详情页：
`第21+n回 · 富士山下网球日`
↓
`EVENT GALLERY`
↓
本次活动照片
↓
`查看本次活动全部照片 →`
↓
相册页面自动进入该活动筛选状态

## 新增活动

1. 在 `data/events.json` 创建新的 `id`
2. 在 `data/gallery.json` 给照片填写相同的 `eventId`
3. 活动详情页增加 `data-event-id="新的id"`
4. 活动与照片就会自动关联

## 设计原则

活动是“内容主线”，相册是“视觉内容库”。
同一张照片只维护一次，避免在多个页面复制图片数据。
