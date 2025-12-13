# 🚀 Crypto Arbitrage Monitor

实时监控 **Variational** 和 **Lighter** 两个交易所之间的 BTC 和 ETH 价格差异。

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## ✨ 功能特性

- ✅ **实时价格监控** - 每10秒自动刷新
- ✅ **双交易所对比** - Variational vs Lighter
- ✅ **多币种支持** - BTC & ETH 一键切换
- ✅ **价差计算** - 自动显示价格差异和百分比
- ✅ **现代化UI** - 深色主题、流畅动画、响应式设计
- ✅ **零成本部署** - Vercel 免费托管

## 📸 预览

界面包含：
- 实时价格对比卡片
- 价差百分比显示
- 自动刷新功能
- 响应式设计（支持手机、平板、电脑）

## 🛠 技术栈

- **前端**: HTML5 + CSS3 + Vanilla JavaScript
- **后端**: Vercel Serverless Functions (Node.js)
- **部署**: Vercel Platform
- **字体**: Google Fonts (Outfit + JetBrains Mono)

## 📊 数据来源

### Variational (omni.variational.io)
- **API**: `POST /api/quotes/indicative`
- **获取**: Mark Price, Bid, Ask, Index Price

### Lighter (mainnet.zklighter.elliot.ai)
- **API**: `GET /api/v1/candlesticks`
- **获取**: Close Price (5分钟K线)

## 🚀 快速开始

### 方法 1: 直接部署到 Vercel（推荐，无需 GitHub）

1. 下载项目文件夹 `arbitrage-monitor`
2. 访问 [vercel.com](https://vercel.com) 并注册/登录
3. 点击 **"Add New..."** → **"Project"**
4. 拖拽上传整个项目文件夹
5. 点击 **"Deploy"**
6. 等待 30-60 秒 → 完成！

### 方法 2: 通过 Vercel CLI 部署

```bash
# 1. 安装 Vercel CLI
npm install -g vercel

# 2. 进入项目目录
cd arbitrage-monitor

# 3. 登录 Vercel
vercel login

# 4. 部署
vercel

# 5. 生产环境部署
vercel --prod
```

### 方法 3: 通过 GitHub 部署

```bash
# 1. 初始化 Git 仓库
git init
git add .
git commit -m "Initial commit"

# 2. 推送到 GitHub
git remote add origin https://github.com/你的用户名/仓库名.git
git push -u origin main

# 3. 在 Vercel 中导入 GitHub 仓库
# 访问 vercel.com → New Project → Import Git Repository
```

## 📁 项目结构

```
arbitrage-monitor/
├── api/
│   └── prices.js          # Serverless API - 获取价格数据
├── public/
│   └── index.html         # 前端页面 - 完整UI
├── vercel.json            # Vercel 配置文件
├── package.json           # 项目依赖配置
└── README.md             # 项目说明文档
```

## 🔌 API 接口

### `GET /api/prices`

获取指定币种的价格数据。

**请求参数:**
| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| symbol | string | 否 | BTC | 币种代码，可选 `BTC` 或 `ETH` |

**返回示例:**
```json
{
  "symbol": "BTC",
  "variational": {
    "bid": 90390.92,
    "ask": 90394.32,
    "price": 90389.35,
    "indexPrice": 90430.81
  },
  "lighter": {
    "price": 90415.8,
    "high": 90454.7,
    "low": 90413.8,
    "volume": 34.0232
  },
  "spread": 26.45,
  "spreadPercent": "0.0293",
  "timestamp": 1765620516000
}
```

## ⚙️ 自定义配置

### 修改刷新间隔

在 `public/index.html` 中找到：

```javascript
function startAutoRefresh() {
    autoRefreshInterval = setInterval(() => {
        fetchPrices();
    }, 10000); // 10000 毫秒 = 10秒
}
```

将 `10000` 修改为你想要的毫秒数（例如 `5000` = 5秒）。

### 添加更多币种

**步骤 1**: 在 HTML 中添加按钮
```html
<button class="btn" data-symbol="SOL">SOL</button>
```

**步骤 2**: 在 `api/prices.js` 中更新 market_id 映射
```javascript
const marketId = symbol === 'BTC' ? 1 : symbol === 'ETH' ? 2 : 3;
```

## 🎨 界面定制

### 修改颜色主题

在 `public/index.html` 的 CSS 变量中修改：

```css
:root {
    --accent-primary: #3b82f6;    /* 主色调 */
    --accent-secondary: #8b5cf6;  /* 辅助色 */
    --green: #10b981;              /* 涨幅颜色 */
    --red: #ef4444;                /* 跌幅颜色 */
}
```

## 🐛 常见问题

### Q: 部署后打不开页面？
**A**: 检查 Vercel 部署日志，确认没有错误。通常等待1-2分钟让 DNS 生效。

### Q: API 调用失败？
**A**: 
1. 打开浏览器开发者工具（F12）→ Console 查看错误
2. 检查 Network 标签查看具体的 API 请求
3. Variational 和 Lighter 的 API 可能需要特定的请求头

### Q: 价格数据不更新？
**A**: 
1. 检查是否网络问题
2. 查看浏览器控制台是否有错误
3. 手动点击刷新按钮测试

### Q: 想本地测试？
**A**: 
```bash
# 安装 Vercel CLI
npm install -g vercel

# 本地运行
vercel dev

# 访问 http://localhost:3000
```

## 📝 注意事项

- ⚠️ Variational 的 API 可能需要认证，当前使用的是公开端点
- ⚠️ Lighter 的 market_id 需要根据实际交易对调整
- ⚠️ 建议添加错误重试机制和限流保护
- ⚠️ 免费的 Vercel 账号有调用次数限制

## 🔒 安全性

- API 调用通过 Serverless Function 代理，避免暴露密钥
- 前端不直接调用第三方 API，防止 CORS 问题
- 可以添加 rate limiting 防止滥用

## 📄 License

MIT License - 随意使用和修改

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📧 联系方式

如有问题，请在 GitHub 上提 Issue。

---

**Built with ❤️ for crypto traders**
