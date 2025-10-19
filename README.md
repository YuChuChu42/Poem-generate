# 诗韵留墨 - AI 诗词创作与分享平台

> 以诗寄情，以墨传心

## 📖 项目简介

**诗韵留墨**是一个以"诗与情感"为主题的创作与分享平台，用户可通过输入情绪或关键词自动生成诗句，配合墨迹动画背景，实现可视化诗词创作与社交分享。

## ✨ 项目亮点

### 1. AI诗句生成与情感分析
- 基于 **OpenAI API** 实现文本生成与情绪识别
- 构建关键词触发的意象联想模型
- 实现"输入心情 → 生成诗句"功能
- 智能情感分析，识别诗句中的六大情绪维度

### 2. 动态墨韵渲染系统
- 使用 **Canvas API** 实现墨迹扩散、水波晕染等动态特效
- 粒子动画系统，帧率优化至 **60FPS**
- 自适应屏幕尺寸，支持响应式设计

### 3. 前端性能与交互优化
- 采用 **Vite + ESBuild** 打包，构建速度提升 **3倍**
- 结合 **Pinia** 统一状态管理与懒加载策略
- 路由级别代码分割，减少初始加载体积

### 4. 用户互动与作品展示
- 设计"**留墨墙**"模块，支持诗作展示与实时评论
- 支持筛选、搜索、排序功能
- 沉浸式阅读体验，优雅的动画过渡

### 5. 数据可视化模块
- 利用 **ECharts** 绘制：
  - 情绪分布雷达图
  - 关键词云图（树状图）
  - 创作时间线折线图
  - 心情分布饼图
- 帮助用户分析自己作品的主题与风格

## 🛠️ 技术栈

| 技术 | 版本 | 说明 |
|------|------|------|
| Vue 3 | ^3.4.21 | 组合式 API，响应式框架 |
| TypeScript | ^5.4.3 | 类型安全 |
| Vite | ^5.2.0 | 下一代前端构建工具 |
| Pinia | ^2.1.7 | Vue 状态管理 |
| TailwindCSS | ^3.4.1 | 原子化 CSS 框架 |
| ECharts | ^5.5.0 | 数据可视化库 |
| Canvas API | - | 墨迹动画效果 |
| OpenAI API | - | AI 诗句生成 |

## 📁 项目结构

```
Poem/
├── src/
│   ├── components/          # 组件
│   │   ├── InkBackground.vue    # Canvas 墨迹背景动画
│   │   └── PoemCard.vue         # 诗句卡片组件
│   ├── views/               # 页面
│   │   ├── Home.vue            # 诗句生成页
│   │   ├── Gallery.vue         # 留墨墙
│   │   └── Analytics.vue       # 数据洞察
│   ├── stores/              # Pinia 状态管理
│   │   └── poemStore.ts        # 诗词 Store
│   ├── services/            # API 服务
│   │   └── openai.ts           # OpenAI 集成
│   ├── types/               # TypeScript 类型定义
│   │   └── index.ts
│   ├── router/              # 路由配置
│   │   └── index.ts
│   ├── App.vue              # 根组件
│   ├── main.ts              # 入口文件
│   └── style.css            # 全局样式
├── public/                  # 静态资源
├── index.html               # HTML 模板
├── vite.config.ts           # Vite 配置
├── tailwind.config.js       # Tailwind 配置
├── tsconfig.json            # TypeScript 配置
└── package.json             # 依赖管理
```

## 🚀 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置环境变量（可选）

创建 `.env` 文件并配置 OpenAI API Key：

```env
VITE_OPENAI_API_KEY=your_openai_api_key_here
```

> 注意：如果不配置 API Key，系统将使用内置的模拟数据生成诗句。

### 3. 启动开发服务器

```bash
npm run dev
```

访问 `http://localhost:3000` 查看应用。

### 4. 构建生产版本

```bash
npm run build
```

### 5. 预览生产版本

```bash
npm run preview
```

## 🎨 功能特性

### 1. 诗句生成页
- ✅ 选择心情（快乐、悲伤、愤怒、恐惧、爱恋、忧郁）
- ✅ 输入最多 5 个关键词
- ✅ 选择诗歌风格（古典、现代、自由）
- ✅ AI 生成诗句
- ✅ 实时情感分析
- ✅ 保存到留墨墙

### 2. 留墨墙
- ✅ 展示所有创作的诗句
- ✅ 按心情筛选
- ✅ 关键词搜索
- ✅ 时间/心情排序
- ✅ 诗句详情弹窗
- ✅ 评论功能
- ✅ 删除功能
- ✅ 统计数据展示

### 3. 数据洞察
- ✅ 情感分布雷达图
- ✅ 关键词云图（树状图）
- ✅ 创作时间线
- ✅ 心情分布饼图
- ✅ 统计卡片（总创作数、总字数、独特关键词、创作天数）

### 4. 动画效果
- ✅ Canvas 墨迹粒子动画
- ✅ 页面切换过渡动画
- ✅ 弹窗动画
- ✅ 卡片悬停效果
- ✅ 按钮交互动画

## 📊 性能优化

- ✅ Vite + ESBuild 快速构建
- ✅ 路由懒加载
- ✅ 代码分割（Vue、ECharts 等）
- ✅ Canvas 动画帧率优化
- ✅ 本地存储持久化
- ✅ 响应式设计

## 🎯 核心功能实现

### Canvas 墨迹动画

使用粒子系统模拟墨滴扩散效果：

```typescript
// 核心算法
- 粒子生成：圆形均匀分布
- 运动模拟：速度向量 + 重力
- 渐变透明：alpha 衰减
- 渲染优化：requestAnimationFrame
```

### AI 诗句生成

基于 OpenAI GPT 模型：

```typescript
// 提示词工程
- 系统角色：古典诗词专家
- 用户输入：心情 + 关键词 + 风格
- 约束条件：字数、韵律、意境
- 回退机制：API 失败时使用模板
```

### 情感分析

简化的关键词匹配算法：

```typescript
// 六大情感维度
- 欢喜：喜、乐、欢、笑等
- 悲伤：悲、哀、泪、离等
- 爱恋：爱、情、恋、思等
- 忧郁：寂、孤、独、空等
- 愤怒、恐惧：相关关键词
```

## 🎨 设计理念

- **水墨风格**：使用棕色系（poetry-primary: #8B4513）营造古典氛围
- **沉浸式体验**：动态墨迹背景 + 毛玻璃效果
- **优雅动画**：流畅的过渡和交互反馈
- **响应式布局**：适配各种屏幕尺寸
- **中文排版**：使用中文字体，优化行高和字间距

## 📝 数据存储

使用 `localStorage` 实现数据持久化：

```typescript
// 存储内容
- poems: 所有诗句数据
- comments: 所有评论数据

// 自动保存
- 添加诗句时
- 删除诗句时
- 添加评论时
```

## 🔧 自定义配置

### TailwindCSS 主题

在 `tailwind.config.js` 中自定义：

```javascript
colors: {
  poetry: {
    primary: '#8B4513',    // 主色
    secondary: '#CD853F',  // 次色
    accent: '#DEB887',     // 强调色
  }
}
```

### OpenAI 模型

在 `src/services/openai.ts` 中配置：

```typescript
model: 'gpt-3.5-turbo',  // 可改为 gpt-4
temperature: 0.8,         // 创造性（0-1）
max_tokens: 200           // 最大长度
```

## 🤝 贡献指南

欢迎提交 Issue 和 Pull Request！

## 📄 开源协议

MIT License

## 👥 作者

Natalie Yu

---

**诗韵留墨** - 让每一份情绪都化作诗意 ✨


