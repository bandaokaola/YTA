# YTA 相册系统

相册与活动系统采用同样的“内容数据与页面结构分离”思路。

## 数据
`data/gallery.json`

每张照片可以记录：
- `eventId`
- `eventNumber`
- `title`
- `image`
- `detail`
- `caption`
- `category`

## 页面能力
- 自动读取照片数据
- 按分类 / 活动筛选
- 关键词搜索
- 响应式 Masonry 风格相册
- 点击放大
- 上一张 / 下一张
- 手机端触摸友好
- 键盘左右键浏览
- ESC 关闭
- 新增照片不需要重新设计页面

## 新增照片
1. 把图片放到 `assets/images/`
2. 在 `data/gallery.json` 增加一条记录
3. 如果照片属于某个活动，填写 `eventId` / `eventNumber`
4. 网站会自动显示

## 后续升级方向
未来可以继续加入：
- 按活动自动聚合相册
- 视频
- 精选封面
- 年度回顾
- 球友故事
- 分享到小红书 / 微信 / LINE
