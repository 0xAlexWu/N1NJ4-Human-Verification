# 🚀 快速入门指南

## 项目已启动 ✅

服务器正在运行：**http://localhost:3000**

## 📋 立即使用

### 1. 打开应用

在浏览器中访问：
```
http://localhost:3000/index.html
```

或者直接双击打开 `index.html` 文件（需要先启动服务器）

### 2. 操作流程

#### 步骤 1：连接钱包
- 点击 **"Connect Wallet"** 按钮
- 在 MetaMask 中确认连接
- 系统会自动检测您的钱包地址

#### 步骤 2：NFT 检测
- 系统自动检查是否持有 N1NJ4:Origin NFT
- 如果检测到 NFT，会显示您的 NFT 卡片
- NFT 信息包括：Token ID、合约地址等

#### 步骤 3：绑定 Passkey
- 点击 **"绑定为灵魂代币"** 按钮
- 按照浏览器提示完成 Passkey 创建
  - 可能需要使用指纹、面容 ID 或其他生物识别
  - 或者使用设备 PIN 码
- 绑定成功后自动记录

#### 步骤 4：查看验证护照
- 绑定完成后显示 **N1NJ4 Passport**
- 包含验证邮戳和详细信息：
  - ✅ 绑定日期
  - ✅ 交易哈希
  - ✅ 钱包地址
  - ✅ Passkey ID

## 🎨 UI 特色

### 动画效果
- ✨ 流畅的页面过渡动画
- 🌊 浮动的背景光晕
- 💫 按钮悬停效果
- 📮 邮戳盖章动画
- ⭐ 旋转的验证徽章

### 设计风格
- 🎭 毛玻璃效果（Glassmorphism）
- 🌈 渐变背景
- 🖤 类似 World App 的黑白配色
- 📱 完全响应式设计

## 🔧 技术要求

### 浏览器要求
- Chrome 67+ ✅
- Edge 18+ ✅
- Firefox 60+ ✅
- Safari 14+ ✅

### 必需工具
- ✅ **MetaMask** 钱包扩展
- ✅ 支持 WebAuthn 的浏览器
- ✅ 支持生物识别的设备（可选）

### 网络要求
- 需要连接到 **Injective 网络**
- 确保 MetaMask 配置了正确的 RPC

## 🌐 API 测试

### 测试 API 是否正常

```bash
# 健康检查
curl http://localhost:3000/api/health

# 查看所有绑定记录
curl http://localhost:3000/api/bindings
```

### API 端点列表

| 方法 | 端点 | 说明 |
|------|------|------|
| POST | `/api/bind` | 绑定 Passkey 到地址 |
| GET | `/api/binding/:address` | 查询特定地址的绑定 |
| GET | `/api/bindings` | 获取所有绑定记录 |
| POST | `/api/verify` | 验证 Passkey 和地址 |
| DELETE | `/api/binding/:address` | 删除绑定记录 |
| GET | `/api/health` | 服务器健康检查 |

## 📊 数据存储

绑定记录保存在：
```
/Users/dongfang/humanid-verification/bindings.json
```

每条记录包含：
- `id` - 唯一标识符
- `address` - 钱包地址
- `passkeyId` - Passkey ID
- `credentialId` - 凭证 ID（Base64）
- `publicKey` - 公钥
- `timestamp` - 绑定时间戳
- `txHash` - 交易哈希
- `createdAt` - 创建时间（ISO 格式）

## 🔐 安全说明

### ⚠️ 重要提示

1. **Passkey 安全**
   - Passkey 使用设备本地生物识别
   - 私钥永不离开设备
   - 无法被钓鱼攻击窃取

2. **本地存储**
   - 当前使用 JSON 文件存储（仅供演示）
   - 生产环境应使用数据库
   - 建议添加加密和访问控制

3. **网络安全**
   - Passkey 需要 HTTPS 或 localhost
   - 建议在生产环境启用 HTTPS
   - 实施速率限制防止滥用

## 🎯 NFT 合约信息

- **合约名称**: N1NJ4:Origin
- **合约地址**: `0x816070929010a3d202d8a6b89f92bee33b7e8769`
- **区块链**: Injective
- **浏览器**: [Blockscout](https://blockscout.injective.network/address/0x816070929010a3d202d8a6b89f92bee33b7e8769)

## 🛠️ 故障排除

### 🔍 使用网络诊断工具

如果遇到网络问题，请使用诊断工具：
```
http://localhost:3000/network-test.html
```

诊断工具可以帮助您：
- ✅ 检查 MetaMask 安装状态
- ✅ 验证当前网络配置
- ✅ 自动切换到 Injective 网络
- ✅ 测试合约连接

### 问题：无法连接 MetaMask
**解决方案**：
- 确保已安装 MetaMask 扩展
- 刷新页面重试 (Ctrl+Shift+R)
- 检查 MetaMask 是否已解锁
- 使用诊断工具检查连接状态

### 问题：网络错误 (Chain ID 不匹配)
**解决方案**：
- Injective Mainnet 的正确 Chain ID 是 **1776** (0x6F0)
- 使用诊断工具自动切换网络
- 手动在 MetaMask 中添加 Injective 网络（详见 CORRECT_CONFIG.md）

### 问题：检测不到 NFT
**解决方案**：
- 确认连接到 Injective Mainnet（Chain ID: 1776）
- 检查地址是否真的持有该 NFT
- 使用诊断工具测试合约连接
- 系统会自动进入演示模式，仍可体验功能

### 问题：合约调用失败
**解决方案**：
- 合约可能不存在或无法访问
- 系统会自动进入**演示模式**
- 您仍可完整体验 Passkey 绑定功能
- 查看 NETWORK_FIX.md 了解详情

### 问题：Passkey 创建失败
**解决方案**：
- 确认浏览器支持 WebAuthn
- 检查是否在 localhost 或 HTTPS 环境
- 尝试使用其他认证方式（PIN 而非生物识别）

### 问题：API 请求失败
**解决方案**：
- 确认服务器正在运行
- 检查端口 3000 是否被占用
- 查看服务器终端的错误日志
- 访问 http://localhost:3000/api/health 测试

## 📞 获取帮助

如遇问题，请检查：
1. 浏览器控制台（F12 > Console）
2. 服务器终端输出
3. `bindings.json` 文件内容

## 🎉 功能演示

完整的用户体验包括：
1. 🎨 精美的 UI 动画
2. 🔗 一键连接钱包
3. 🖼️ NFT 持有检测
4. 🔑 Passkey 生物识别
5. 📋 数据持久化存储
6. 📜 验证护照展示
7. 🔄 完整的 API 接口

## 🚀 下一步

- 添加更多 NFT 合约支持
- 实现数据库存储
- 添加用户认证系统
- 支持多链 NFT 检测
- 创建管理后台
- 部署到生产环境

---

**享受使用 N1NJ4 Human Verification！** 🥷✨
