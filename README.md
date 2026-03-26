# Thor Resume Site

![Thor Resume Site Preview](./docs/site-preview.png)

这是一个用于个人品牌展示的简历网站项目，主角是 `Thor`，定位是一位产品经理。

它不只是一个普通的 landing page，而是一个带有作品案例、职业经历、能力展示和留言能力的个人站点。

项目也会明确说明：这个站点是使用 `Qoder` 辅助制作的。

```text
+------------------------------------------------------+
| Thor Resume Site                                     |
+------------------------------------------------------+
| 角色: Product Manager                                |
| 类型: 个人简历 / 作品集 / 自媒体展示站               |
| 特点: 前端展示 + 本地留言 API + SQLite 数据存储      |
| 制作方式: Qoder + React + TypeScript + Vite          |
+------------------------------------------------------+
```

## 1. 这是什么

这是 `Thor 产品经理个人品牌展示` 场景下的个人简历网站。

站点核心内容包括：

- 个人介绍
- 产品项目案例展示
- 技能与能力说明
- 职业经历时间线
- 联系我 / 留言区

你可以把它理解成一个更有表达力的 PM 个人主页：

```text
访客进入站点
   |
   v
[认识 Thor]
   |
   v
[看项目案例]
   |
   v
[看经验与能力]
   |
   v
[留言 / 建立联系]
```

## 2. 技术栈

这个项目当前使用的技术栈如下：

- `React 19`
- `TypeScript`
- `Vite 6`
- `Tailwind CSS 4`
- `Motion`
- `Express`
- `better-sqlite3`
- `pnpm`
- `Qoder`

可以把它理解成这样：

```text
                +----------------------+
                |      Qoder           |
                |  辅助项目制作与迭代   |
                +----------+-----------+
                           |
                           v
 +-------------------------+-------------------------+
 |                       Frontend                    |
 +---------------------------------------------------+
 | React 19 + TypeScript + Vite + Tailwind CSS 4     |
 +-------------------------+-------------------------+
                           |
                           v
 +-------------------------+-------------------------+
 |                        Backend                    |
 +---------------------------------------------------+
 | Express API + better-sqlite3 (portfolio.db)       |
 +---------------------------------------------------+
```

其中：

- `React + TypeScript` 负责页面组件和交互逻辑
- `Vite` 负责前端构建
- `Tailwind CSS 4` 负责样式系统
- `Motion` 负责页面动效
- `Express` 负责本地 API
- `better-sqlite3` 负责留言数据落盘
- `Qoder` 负责辅助完成这个站点的设计与开发过程

## 3. 如何本地运行

### 环境要求

建议使用以下环境：

- `Node.js 20+`
- `pnpm 9+`

### 安装依赖

```bash
pnpm install
```

### 启动项目

```bash
pnpm dev
```

启动后访问：

```text
http://localhost:3000
```

因为当前开发脚本走的是 `server.ts`，所以本地运行路径是：

```text
pnpm dev
   |
   v
Express Server
   |
   +--> /api/messages
   +--> /api/contact
   |
   v
Vite Middleware
   |
   v
React App
```

### 构建前端产物

如果你只想构建前端静态文件，可以运行：

```bash
pnpm build
```

构建完成后会生成：

```text
dist/
```

## 4. 如何用 Cloudflare 发布这个站

先说结论：

```text
当前项目 = 前端静态页面 + 本地 Express API + SQLite
```

所以发布到 Cloudflare 时，要分两种理解：

### 方案 A：只发布前端静态站

这个方案最简单，适合展示简历和作品集页面。

流程如下：

```text
GitHub Repo
   |
   v
Cloudflare Pages
   |
   v
Build Command: pnpm build
Output Dir: dist
   |
   v
公开访问站点
```

#### 步骤 1：把项目推到 GitHub

确保仓库已经提交并推送到 GitHub。

#### 步骤 2：登录 Cloudflare Pages

进入 Cloudflare Dashboard，创建一个新的 `Pages` 项目，并连接你的 GitHub 仓库。

#### 步骤 3：填写构建配置

推荐配置如下：

```text
Framework preset: Vite
Build command   : pnpm build
Build output dir: dist
Root directory  : /
```

如果 Cloudflare 里需要指定 Node 版本，建议设置：

```text
NODE_VERSION=20
```

#### 步骤 4：开始部署

Cloudflare 会自动拉取仓库、安装依赖、执行构建，并把 `dist/` 发布成静态网站。

### 方案 B：想让留言功能也在线可用

这个项目当前的留言功能依赖：

- `Express`
- `better-sqlite3`
- 本地 `portfolio.db`

这套实现是本地 Node 环境思路，不是 Cloudflare Pages 原生静态托管思路。

也就是说：

```text
Cloudflare Pages 可以直接发布页面
BUT
当前 /api/contact 和 /api/messages 不能原样直接跑在静态 Pages 上
```

如果你希望留言功能在 Cloudflare 上也能正常工作，推荐后续改造成：

```text
Express API         -> Cloudflare Functions / Workers
better-sqlite3      -> Cloudflare D1
本地 portfolio.db   -> 云端数据库
```

所以如果你现在只是想把这个简历站发出去：

- 直接走 `Cloudflare Pages`
- 先发布前端展示部分
- 留言功能后续再升级到 `Workers + D1`

## 5. 仓库使用建议

如果你想继续基于这个项目做自己的个人站，可以这样改：

```text
1. 替换头像
2. 替换项目案例
3. 替换个人介绍
4. 替换职业经历
5. 替换社交链接
6. 视情况升级留言后端
```

## 6. 最后

如果这个仓库对你有帮助，欢迎：

- 点个 `Star`
- 点个 `Like`
- Fork 一份做成你自己的个人简历站

```text
如果它帮你更快做出了自己的个人网站
那就顺手给这个仓库点个赞吧 :)
```
