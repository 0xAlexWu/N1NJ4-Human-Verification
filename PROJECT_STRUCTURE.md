# 📁 项目结构说明

```
humanid-verification/
│
├── 📄 index.html               # 主 HTML 文件
│   ├── 钱包连接界面
│   ├── NFT 展示区域
│   ├── Passkey 绑定按钮
│   └── 验证护照展示
│
├── 🎨 styles.css               # 样式文件
│   ├── World App 风格设计
│   ├── 动画效果定义
│   ├── 响应式布局
│   └── 毛玻璃效果
│
├── 💻 app.js                   # 前端 JavaScript
│   ├── 钱包连接逻辑（Ethers.js）
│   ├── NFT 检测功能
│   ├── Passkey 注册（WebAuthn）
│   ├── API 调用
│   └── UI 交互控制
│
├── 📝 app.ts                   # TypeScript 源文件
│   └── (编译后生成 app.js)
│
├── 🚀 simple-server.js         # 简化版后端服务器
│   ├── 无需外部依赖
│   ├── 内置 HTTP 服务器
│   ├── 静态文件服务
│   ├── RESTful API
│   └── JSON 文件存储
│
├── 🚀 server.js                # 完整版后端服务器
│   ├── 使用 Express 框架
│   ├── CORS 支持
│   └── 更多功能扩展
│
├── 📦 package.json             # Node.js 项目配置
│   ├── 依赖列表
│   ├── 脚本命令
│   └── 项目元数据
│
├── 📊 bindings.json            # 数据存储文件（运行时生成）
│   └── 保存所有绑定记录
│
├── 📖 README.md                # 项目说明文档
│   ├── 功能介绍
│   ├── 技术栈
│   ├── API 文档
│   └── 使用说明
│
├── 🚀 QUICKSTART.md            # 快速入门指南
│   ├── 立即使用步骤
│   ├── 操作流程
│   ├── 故障排除
│   └── API 测试
│
├── 📁 PROJECT_STRUCTURE.md     # 本文件
│   └── 项目结构说明
│
├── 🧪 test-api.sh              # API 测试脚本
│   └── 自动化测试所有端点
│
└── 🚫 .gitignore               # Git 忽略配置
    ├── node_modules
    ├── bindings.json
    └── 其他临时文件
```

## 🔑 核心文件详解

### 1. index.html
**主要区块：**
- `header` - 标题和 Logo
- `connectSection` - 钱包连接按钮
- `nftSection` - NFT 展示和绑定按钮
- `verifiedSection` - 验证护照展示
- `loadingOverlay` - 加载动画
- `toast` - 提示消息

**设计元素：**
- 🌊 背景装饰球体（.orb）
- 🎴 主卡片（.card）
- 📮 邮戳动画（.stamp）
- ⭐ 验证徽章（.verification-badge）

### 2. styles.css
**样式模块：**
```
全局变量 (CSS Variables)
  ├── 颜色系统
  ├── 阴影定义
  └── 动画时长

布局组件
  ├── 容器布局
  ├── 卡片样式
  └── 网格系统

动画效果
  ├── slideUp - 上滑入场
  ├── fadeIn - 淡入
  ├── pulse - 脉冲
  ├── float - 浮动
  ├── spin - 旋转
  ├── shimmer - 闪烁
  ├── scaleIn - 缩放入场
  ├── stampIn - 邮戳盖章
  └── toastIn - 提示弹出

响应式设计
  └── 移动端适配 (@media)
```

### 3. app.js / app.ts
**代码结构：**
```javascript
// 常量定义
const NFT_CONTRACT_ADDRESS
const API_ENDPOINT
const ERC721_ABI

// 全局状态
let provider, signer, userAddress, nftData

// 工具函数
showLoading()
hideLoading()
showToast()
formatAddress()

// 核心功能
checkMetaMask()      // 检查钱包
connectWallet()      // 连接钱包
checkNFT()           // 检测 NFT
displayNFT()         // 展示 NFT
registerPasskey()    // 注册 Passkey
bindPasskey()        // 绑定到地址
showVerificationComplete() // 显示结果

// 辅助函数
arrayBufferToBase64()
generateTxHash()

// 事件监听
connectWalletBtn.addEventListener()
bindPasskeyBtn.addEventListener()
```

### 4. simple-server.js
**服务器架构：**
```javascript
// 核心模块
http (内置 HTTP 服务器)
fs (文件系统操作)
path (路径处理)
url (URL 解析)

// 主要功能
├── ensureDataFile()    // 初始化数据文件
├── readBindings()      // 读取记录
├── writeBindings()     // 写入记录
├── sendJSON()          // JSON 响应
├── serveStatic()       // 静态文件
├── parseBody()         // 解析请求体
└── server.listen()     // 启动服务

// API 路由
POST   /api/bind              // 绑定
GET    /api/binding/:address  // 查询
GET    /api/bindings          // 列表
POST   /api/verify            // 验证
DELETE /api/binding/:address  // 删除
GET    /api/health            // 健康检查
```

## 📊 数据流程

```
用户操作流程：
1. 用户点击 "Connect Wallet"
   └→ app.js: connectWallet()
      └→ MetaMask: 请求连接
         └→ app.js: checkNFT()
            └→ 智能合约: balanceOf()
               └→ 检测到 NFT
                  └→ app.js: displayNFT()

2. 用户点击 "绑定为灵魂代币"
   └→ app.js: bindPasskey()
      └→ app.js: registerPasskey()
         └→ WebAuthn API: 创建凭证
            └→ app.js: fetch('/api/bind')
               └→ server.js: POST /api/bind
                  └→ bindings.json: 保存记录
                     └→ app.js: showVerificationComplete()

3. API 查询流程
   └→ 客户端: fetch('/api/binding/:address')
      └→ server.js: GET /api/binding/:address
         └→ bindings.json: 读取数据
            └→ 客户端: 返回结果
```

## 🎯 技术栈分层

```
前端层
├── HTML5 - 结构
├── CSS3 - 样式和动画
└── JavaScript/TypeScript - 逻辑

Web3 层
├── Ethers.js - 区块链交互
├── MetaMask - 钱包连接
└── ERC721 - NFT 标准

身份验证层
├── WebAuthn - Web 标准
├── PublicKeyCredential - 凭证
└── Navigator.credentials - 浏览器 API

后端层
├── Node.js - 运行时
├── HTTP Server - Web 服务
└── Express (可选) - 框架

数据层
├── JSON - 文件存储
└── File System - 持久化

区块链层
├── Injective - 网络
├── Smart Contract - NFT 合约
└── Blockscout - 浏览器
```

## 🔄 文件依赖关系

```
index.html
├── 引用 styles.css
├── 引用 ethers.js (CDN)
└── 引用 app.js

app.js
├── 调用 simple-server.js API
└── 使用 ethers.js

simple-server.js
├── 读写 bindings.json
└── 服务 index.html, styles.css, app.js

package.json
└── 定义 server.js 依赖
```

## 📈 扩展建议

### 可添加的文件：
```
humanid-verification/
├── 🗄️ database/
│   ├── schema.sql          # 数据库结构
│   └── migrations/         # 迁移脚本
│
├── 🧪 tests/
│   ├── unit/               # 单元测试
│   ├── integration/        # 集成测试
│   └── e2e/                # 端到端测试
│
├── 📝 docs/
│   ├── API.md              # API 详细文档
│   ├── ARCHITECTURE.md     # 架构设计
│   └── DEPLOYMENT.md       # 部署指南
│
├── 🔧 config/
│   ├── development.json    # 开发配置
│   ├── production.json     # 生产配置
│   └── networks.json       # 网络配置
│
└── 🎨 assets/
    ├── images/             # 图片资源
    ├── fonts/              # 字体文件
    └── icons/              # 图标文件
```

## 🛠️ 开发工作流

1. **启动开发服务器**
   ```bash
   node simple-server.js
   ```

2. **编辑前端代码**
   - 修改 `index.html`, `styles.css`, `app.js`
   - 刷新浏览器查看效果

3. **测试 API**
   ```bash
   chmod +x test-api.sh
   ./test-api.sh
   ```

4. **编译 TypeScript**（可选）
   ```bash
   npm run build
   ```

5. **查看数据**
   ```bash
   cat bindings.json
   ```

## 🎓 学习资源

- **Web3**: [Ethers.js 文档](https://docs.ethers.org/)
- **WebAuthn**: [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/Web_Authentication_API)
- **NFT**: [ERC721 标准](https://eips.ethereum.org/EIPS/eip-721)
- **Injective**: [官方文档](https://docs.injective.network/)

---

**项目结构清晰，易于理解和扩展！** 🚀
