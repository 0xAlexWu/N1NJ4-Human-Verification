# 🔗 Injective 网络配置指南

## 📌 什么是 Injective？

Injective 是一个高性能的 Layer-1 区块链，专为去中心化金融（DeFi）应用而构建。它支持 EVM 兼容性，允许运行以太坊智能合约。

### ⚠️ 重要：关于 Chain ID

**Injective Mainnet 的正确配置：**
- Chain ID: **1776** (十进制)
- Chain ID: **0x6F0** (十六进制)
- RPC URL: **https://sentry.evm-rpc.injective.network**

请确保使用这些正确的参数配置 MetaMask。

## 🦊 在 MetaMask 中添加 Injective 网络

### 方法一：自动添加（推荐）

访问应用时，如果检测到您未连接 Injective 网络，系统会自动提示添加。

### 方法二：手动添加

1. 打开 MetaMask
2. 点击顶部的网络下拉菜单
3. 点击"添加网络"
4. 点击"手动添加网络"
5. 填入以下信息：

#### Injective Mainnet

```
网络名称: Injective Mainnet
RPC URL: https://sentry.evm-rpc.injective.network
链 ID: 1776
货币符号: INJ
区块浏览器: https://blockscout.injective.network
```

**重要提示：** Injective Mainnet 的正确 Chain ID 是 **1776** (0x6F0)。

#### Injective 测试网

```
网络名称: Injective Testnet
RPC URL: https://testnet.evm.injective.network
链 ID: 2423 (测试网)
货币符号: INJ
区块浏览器: https://testnet.explorer.injective.network
```

## 🎯 N1NJ4:Origin NFT 合约

### 合约信息

- **合约地址**: `0x816070929010a3d202d8a6b89f92bee33b7e8769`
- **合约名称**: N1NJ4:Origin
- **标准**: ERC721
- **网络**: Injective 主网

### 在浏览器中查看

访问：[Blockscout - N1NJ4:Origin](https://blockscout.injective.network/address/0x816070929010a3d202d8a6b89f92bee33b7e8769)

## 💰 获取 INJ 代币

### 主网

1. **交易所购买**
   - Binance
   - Coinbase
   - Kraken
   - 等

2. **跨链桥**
   - Injective Bridge
   - 从其他链桥接资产

### 测试网

1. **水龙头（Faucet）**
   - 访问 Injective 测试网水龙头
   - 输入您的地址
   - 获取测试 INJ

2. **Discord 社区**
   - 加入 Injective Discord
   - 在水龙头频道请求测试币

## 🔍 检查 NFT 持有情况

### 通过区块浏览器

1. 访问：https://blockscout.injective.network/
2. 搜索您的钱包地址
3. 点击"Tokens"标签
4. 查找 N1NJ4:Origin NFT

### 通过应用

1. 连接钱包到本应用
2. 系统自动检测 NFT 持有情况
3. 如果持有，会显示 NFT 详情

## 📝 智能合约交互

### 读取方法

```javascript
// 检查余额
balanceOf(address owner) returns (uint256)

// 获取代币 ID
tokenOfOwnerByIndex(address owner, uint256 index) returns (uint256)

// 获取合约名称
name() returns (string)

// 获取合约符号
symbol() returns (string)
```

### 使用 Ethers.js

```javascript
const provider = new ethers.providers.Web3Provider(window.ethereum);
const contract = new ethers.Contract(
    "0x816070929010a3d202d8a6b89f92bee33b7e8769",
    ERC721_ABI,
    provider
);

// 检查是否持有 NFT
const balance = await contract.balanceOf(userAddress);
console.log("NFT Balance:", balance.toString());
```

## ⚙️ 切换网络（编程方式）

### 自动切换到 Injective

```javascript
async function switchToInjective() {
    try {
        await window.ethereum.request({
            method: 'wallet_switchEthereumChain',
            params: [{ chainId: '0x6F0' }], // 1776 的十六进制
        });
    } catch (switchError) {
        // 如果网络不存在，添加它
        if (switchError.code === 4902) {
            try {
                await window.ethereum.request({
                    method: 'wallet_addEthereumChain',
                    params: [{
                        chainId: '0x6F0', // 1776 的十六进制
                        chainName: 'Injective Mainnet',
                        nativeCurrency: {
                            name: 'Injective',
                            symbol: 'INJ',
                            decimals: 18
                        },
                        rpcUrls: ['https://sentry.evm-rpc.injective.network'],
                        blockExplorerUrls: ['https://blockscout.injective.network']
                    }]
                });
            } catch (addError) {
                console.error('添加网络失败:', addError);
            }
        }
    }
}
```

## 🛠️ 常见问题

### Q: 为什么检测不到我的 NFT？

**A**: 请检查：
1. 是否连接到 Injective 主网
2. 地址是否正确
3. 是否真的持有该 NFT
4. 刷新页面重试

### Q: 交易失败怎么办？

**A**: 可能的原因：
1. Gas 不足 - 确保有足够的 INJ
2. 网络拥堵 - 稍后重试
3. RPC 问题 - 尝试切换 RPC 节点

### Q: 如何查看交易历史？

**A**: 
1. 访问 Blockscout
2. 输入您的地址
3. 查看"Transactions"标签

### Q: 可以在其他链上使用吗？

**A**: 
当前仅支持 Injective 网络。如需支持其他链，请修改配置文件中的网络设置。

## 🔐 安全提示

⚠️ **重要**：

1. **保护私钥**
   - 永远不要分享您的私钥或助记词
   - 使用硬件钱包存储大额资产

2. **验证合约地址**
   - 始终确认合约地址正确
   - 通过官方渠道获取地址

3. **谨慎交互**
   - 在签名前仔细检查交易详情
   - 不要连接不信任的 DApp

4. **网络安全**
   - 确保使用 HTTPS 连接
   - 避免使用公共 WiFi 进行交易

## 📚 相关资源

- **Injective 官网**: https://injective.com/
- **开发者文档**: https://docs.injective.network/
- **区块浏览器**: https://blockscout.injective.network/
- **Discord 社区**: https://discord.gg/injective
- **Twitter**: https://twitter.com/Injective_

## 🚀 快速测试

### 使用 Injective Testnet

如果您想在不花费真实 INJ 的情况下测试应用：

1. 添加 Injective 测试网到 MetaMask
2. 从水龙头获取测试 INJ
3. 部署测试 NFT 合约或使用现有测试 NFT
4. 修改 `config.js` 中的合约地址
5. 测试应用功能

### 示例测试流程

```bash
# 1. 启动服务器
node simple-server.js

# 2. 在浏览器中打开
open http://localhost:3000/index.html

# 3. 连接 MetaMask（测试网）

# 4. 测试 NFT 检测功能

# 5. 测试 Passkey 绑定功能
```

---

**准备好体验 Injective 上的 N1NJ4 Human Verification 了吗？** 🥷✨
