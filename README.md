# Smart Dot · 个人助理工作台（BaJao）

一套纯静态、可直接托管的个人助理交互演示站。零构建、零后端、零外部 CDN 依赖，`public/` 目录即产物。

- 品牌：**Smart Dot**
- 署名：**BaJao**
- 短标识：**smart-dot**
- 行业场景：**个人助理**（日程 / 账单 / 出行 / 采买 / 阅读 / 自动化 / 家居）
- 主题色：**#0f766e 深海青蓝**，Q 版（chibi）圆润风格，含深色模式

## 目录结构

```
smart-dot-site/
├─ public/               # 静态站点根目录（部署只用这个）
│  ├─ index.html         # 桌面端工作台
│  ├─ mobile.html        # 移动端体验
│  ├─ styles.css  mobile.css
│  ├─ data.js            # 演示数据（合成数据，非真实记录）
│  ├─ views.js  app.js  mobile.js
│  └─ arch-modal.js      # 首次访问的架构导览弹窗
├─ src/worker.js         # Cloudflare Worker 入口（/mobile 重写 + 静态资源）
├─ scripts/dev-server.js # 本地预览服务器（Node 内置模块，无依赖）
├─ vercel.json           # Vercel 配置
├─ wrangler.jsonc        # Cloudflare Workers/Pages 配置
└─ .shots/               # 验收截图（不参与部署）
```

## 本地预览

本机没有 python，用 Node 直接起：

```powershell
cd smart-dot-site
node scripts/dev-server.js 8788
```

然后打开 `http://127.0.0.1:8788`（桌面端）或 `http://127.0.0.1:8788/mobile`（移动端）。

也可以用任意静态服务器，等价写法：`npx --yes serve public -l 8788`。

## 部署到 Cloudflare Pages（GitHub 三步）

**第 1 步：推到 GitHub**

```powershell
cd smart-dot-site
git init
git add .
git commit -m "feat: Smart Dot 个人助理演示站"
git branch -M main
git remote add origin https://github.com/<你的账号>/smart-dot.git
git push -u origin main
```

**第 2 步：Cloudflare 连接仓库**

Dashboard → Workers & Pages → Create → Pages → Connect to Git → 选 `smart-dot` 仓库。
Framework preset 选 `None`，**Build command 留空**，**Build output directory 填 `public`**，Save and Deploy。

**第 3 步：验证与自定义域**

部署完成后访问 `<项目名>.pages.dev`，确认 `/` 与 `/mobile` 都正常。`/mobile` 不需要任何重写规则——Cloudflare Pages 会自动把 `mobile.html` 认作 `/mobile` 的规范地址（访问 `/mobile.html` 会被 308 到 `/mobile`）。若用自己的域名，在 Pages → Custom domains 里绑定即可。

> ⚠️ 不要在 `public/_redirects` 里写 `/mobile /mobile.html 200`：Pages 会把 `.html` 目标 308 回 `/mobile`，形成 `ERR_TOO_MANY_REDIRECTS` 死循环。仓库里刻意不放 `_redirects`。
>
> Cloudflare Pages 会提示 `wrangler.jsonc` “does not appear to be valid … `pages_build_output_dir`”，这是正常的：Pages 构建不需要 `main`（`src/worker.js` 只在 `wrangler deploy` 走 Workers 时生效），构建输出目录按 Dashboard 里填的 `public` 即可。

也可以用 Wrangler 一条命令直传（不需要 GitHub）：

```powershell
npx wrangler deploy
```

## 验收记录

| 项目 | 结果 |
| --- | --- |
| `node --check`（public 下 5 个 JS + src/worker.js） | 6/6 通过，0 语法错误 |
| 品牌残留 grep（原项目名、原作者名、参考域名、网关名等 9 个关键词） | 全部 0 命中 |
| `vercel.json` / `wrangler.jsonc` 语义校验 | 通过 |
| 桌面端 / 移动端 / 深色模式渲染 | 已截图确认，无白屏、无横向溢出 |

## 说明

- 演示数据全部为合成内容，用于展示多 Dot 协同、工作区长期记忆与审批边界，不对应任何真实用户记录。
- 站点为纯前端静态演示，聊天回复为内置样例文案，不发起任何后端请求。
- localStorage 键：`smart-dot_demo_state_v1`（界面状态）、`smart-dot_arch_intro_v1`（首次弹窗）。
