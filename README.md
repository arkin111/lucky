# 灵枢 LuckyDS

**宇宙能量数据模型 · 人生战略推演系统**

灵枢（LuckyDS）是一个融合传统玄学智慧与现代 AI 技术的全栈平台，提供八字命理、紫微斗数、塔罗占卜、星座运势、周公解梦等多元命理推演服务，并接入大语言模型实现智能解读。

---

## 技术栈

| 层级 | 技术 |
|------|------|
| 前端 | React 19 + TypeScript + Vite 8 + Tailwind CSS 4 |
| 状态管理 | Zustand |
| 图表 | ECharts 6 |
| 路由 | React Router 7 |
| 图标 | Lucide React |
| 后端 | Express 4 + TypeScript |
| 数据库 | PostgreSQL 16 |
| 缓存 | Redis 7 |
| 认证 | JWT + bcrypt |
| 数据校验 | Zod |
| AI 模型 | DeepSeek / OpenAI 兼容接口 |
| 容器化 | Docker Compose |

---

## 功能模块

### 命理推演
- **八字命理** — 根据出生年月日时排盘推演，生成详细命理报告
- **紫微斗数** — 十二宫星曜排布与人生格局分析
- **星座运势** — 十二星座每日/周/月运势

### 占卜预测
- **塔罗牌** — 3D 交互式塔罗抽牌与解读，支持多种牌阵
- **周易占卜** — 传统六爻占卜推演
- **黄道吉日** — 择日查询，宜忌分析

### 心理与自我探索
- **心理测试** — MBTI、情绪评估、人格测试
- **周公解梦** — 梦境关键词解读，支持 AI 深度释梦
- **缘分合盘** — 双人八字/星座配对分析

### AI 智能助手
- **AI 命理对话** — 接入 DeepSeek 大模型，提供实时命理问答
- **智能解读** — 塔罗牌、梦境等模块的 AI 增强解读

### 社区与商业
- **命理师入驻** — 认证命理师提供付费咨询服务
- **在线课程** — 玄学/命理视频课程购买与学习
- **灵性商城** — 开运饰品、水晶等商品购买
- **支付系统** — 订单管理与支付集成

---

## 快速开始

### 环境要求

- Node.js >= 18
- Docker & Docker Compose
- pnpm / npm

### 1. 启动基础设施

```bash
docker-compose up -d
```

启动 PostgreSQL 16 和 Redis 7，数据库表结构将自动初始化。

### 2. 配置环境变量

```bash
cp server/.env.example server/.env
```

编辑 `server/.env`：

```env
PORT=4000
DATABASE_URL=postgresql://lucky:lucky_secret_2024@localhost:5432/lucky_ds
REDIS_URL=redis://localhost:6379
JWT_SECRET=your-jwt-secret
ENCRYPTION_KEY=your-aes-256-encryption-key-32chars
AI_API_KEY=your-deepseek-api-key
AI_MODEL=deepseek-chat
```

### 3. 启动后端

```bash
cd server
npm install
npm run dev
```

后端运行在 `http://localhost:4000`

### 4. 启动前端

```bash
cd client
npm install
npm run dev
```

前端运行在 `http://localhost:5173`

---

## 项目结构

```
lucky-ds/
├── client/                  # React 前端
│   ├── src/
│   │   ├── components/      # 通用组件（UI组件库、K线图、3D塔罗牌等）
│   │   ├── pages/           # 页面组件（首页、八字、塔罗、商城等 17 个页面）
│   │   ├── services/        # API 请求封装
│   │   ├── store/           # Zustand 全局状态
│   │   ├── data/            # 静态数据（八字、塔罗牌面数据）
│   │   ├── hooks/           # 自定义 Hooks
│   │   ├── utils/           # 工具函数
│   │   └── styles/          # 全局样式与主题
│   └── vite.config.ts
├── server/                  # Express 后端
│   └── src/
│       ├── routes/          # API 路由（auth、bazi、tarot、dream、fortune、ai 等）
│       ├── middleware/       # 中间件（认证、限流、错误处理）
│       ├── utils/           # 工具（AI 调用、AES 加密）
│       └── config/          # 配置文件
├── database/
│   └── schema.sql           # 数据库建表脚本
└── docker-compose.yml       # Docker 编排
```

---

## API 概览

| 路由 | 说明 |
|------|------|
| `/api/auth` | 用户注册/登录/认证 |
| `/api/user` | 用户信息管理 |
| `/api/bazi` | 八字排盘与报告 |
| `/api/fortune` | 每日运势 |
| `/api/tarot` | 塔罗牌占卜 |
| `/api/dream` | 梦境解读 |
| `/api/ai` | AI 对话 |
| `/api/payment` | 支付与订单 |

---

## 安全设计

- 用户敏感数据（邮箱、出生地）采用 AES-256 加密存储
- 密码使用 bcrypt 加盐哈希
- JWT Token 认证 + 请求频率限制（rate-limit）
- Zod 输入校验防止注入攻击
- PostgreSQL 参数化查询防止 SQL 注入

---

## License

MIT
