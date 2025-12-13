# 🚀 快速部署指南（3分钟完成）

## 📦 你已经拥有的文件

```
arbitrage-monitor/
├── api/prices.js        ← 后端代码
├── public/index.html    ← 前端页面
├── vercel.json          ← 配置文件
├── package.json         ← 依赖配置
├── README.md           ← 详细文档
└── DEPLOY.md          ← 本文件
```

---

## 方法 1️⃣: 最简单 - 直接上传（推荐新手）

### 步骤：

1. **访问 Vercel**
   - 打开 https://vercel.com
   - 点击右上角 **Sign Up**（注册）或 **Log In**（登录）
   - 可以用 GitHub、GitLab、Bitbucket 或 Email 注册

2. **创建新项目**
   - 登录后，点击 **"Add New..."** → **"Project"**

3. **上传文件**
   - 看到 "Import Git Repository" 页面
   - 找到 **"Or, upload your project files"** 
   - 点击 **"Upload"** 按钮
   - 拖拽整个 `arbitrage-monitor` 文件夹到页面上

4. **配置项目**
   - **Project Name**: 自动生成（可以修改）
   - **Framework Preset**: 选择 `Other`
   - **Root Directory**: 保持默认 `./`
   - **Build Command**: 留空
   - **Output Directory**: 留空或填 `public`
   - **Install Command**: 留空

5. **部署**
   - 点击 **"Deploy"** 按钮
   - 等待 30-60 秒

6. **完成！** 🎉
   - 看到 "Congratulations" 页面
   - 点击 **"Visit"** 查看你的网站
   - 你会得到一个网址，类似: `https://你的项目名.vercel.app`

---

## 方法 2️⃣: 使用命令行（推荐开发者）

### 前提条件：
- 安装了 Node.js (https://nodejs.org)
- 会使用命令行/终端

### 步骤：

```bash
# 1. 安装 Vercel CLI
npm install -g vercel

# 2. 进入项目目录
cd arbitrage-monitor

# 3. 登录 Vercel（会打开浏览器）
vercel login

# 4. 部署项目
vercel

# 按照提示操作：
# - Set up and deploy? → Yes
# - Which scope? → 选择你的账号
# - Link to existing project? → No
# - What's your project's name? → 按回车（使用默认）
# - In which directory is your code located? → ./ （按回车）

# 5. 等待部署完成
# 你会看到类似这样的输出：
# ✅ Production: https://你的项目名.vercel.app [copied to clipboard]

# 6. 访问网址，完成！
```

**生产环境部署（正式上线）**：
```bash
vercel --prod
```

---

## 方法 3️⃣: 通过 GitHub（最专业）

### 步骤：

**A. 上传到 GitHub**

1. 在 GitHub 创建新仓库
   - 访问 https://github.com/new
   - Repository name: `arbitrage-monitor`
   - 选择 Public 或 Private
   - 点击 **Create repository**

2. 上传代码到 GitHub
   ```bash
   cd arbitrage-monitor
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/你的用户名/arbitrage-monitor.git
   git push -u origin main
   ```

**B. 连接 Vercel**

1. 访问 https://vercel.com
2. 点击 **"Add New..."** → **"Project"**
3. 选择 **"Import Git Repository"**
4. 选择 **"GitHub"** 并授权
5. 找到 `arbitrage-monitor` 仓库，点击 **"Import"**
6. 保持默认配置，点击 **"Deploy"**
7. 完成！

**优点**：
- 以后只需 `git push`，Vercel 自动部署
- 有代码版本控制
- 方便团队协作

---

## 🎯 部署后的操作

### 1. 获取你的网址
部署成功后，你会得到类似这样的网址：
```
https://arbitrage-monitor-xxxx.vercel.app
```

### 2. 测试功能
- 打开网址
- 点击 BTC / ETH 切换
- 点击 Refresh 按钮
- 查看价格是否正常显示

### 3. 自定义域名（可选）
1. 在 Vercel 项目设置中
2. 点击 **"Domains"**
3. 添加你自己的域名

---

## ❓ 常见问题

### Q1: 上传后显示 404 错误
**解决**：
- 检查文件结构是否正确
- 确保 `public/index.html` 文件存在
- 重新部署一次

### Q2: API 调用失败
**解决**：
- 打开浏览器开发者工具（F12）
- 查看 Console 和 Network 标签
- 检查是否有 CORS 错误

### Q3: 部署后一直转圈
**解决**：
- 等待 2-3 分钟（第一次部署可能较慢）
- 刷新页面
- 检查 Vercel 的 Deployment Logs

### Q4: 想要修改代码
**解决**：

**如果用方法 1（直接上传）**：
- 修改本地文件
- 重新上传整个文件夹到 Vercel

**如果用方法 3（GitHub）**：
```bash
# 修改代码后
git add .
git commit -m "更新说明"
git push
# Vercel 会自动重新部署
```

### Q5: 免费额度够用吗？
**答案**：
- Vercel 免费版足够个人使用
- 每月 100GB 流量
- 无限次部署
- 如果流量大，可以升级 Pro 版

---

## 📞 需要帮助？

1. **查看 Vercel 文档**: https://vercel.com/docs
2. **查看部署日志**: Vercel Dashboard → 你的项目 → Deployments
3. **检查浏览器控制台**: 按 F12 查看错误信息

---

## 🎉 恭喜！

如果一切顺利，你的套利监控工具已经上线了！

**下一步**：
- 分享你的网址给朋友
- 自定义 UI 颜色和样式
- 添加更多交易对
- 添加价格提醒功能

**Happy Trading! 📈**
