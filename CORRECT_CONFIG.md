# ✅ 正确的 Injective 网络配置

## 🎯 官方配置参数

根据 Injective 官方文档，正确的配置如下：

### Injective Mainnet

```
网络名称: Injective Mainnet
RPC URL: https://sentry.evm-rpc.injective.network
Chain ID: 1776 (十进制)
Chain ID (Hex): 0x6F0
货币符号: INJ
区块浏览器: https://blockscout.injective.network
```

## 📝 在 MetaMask 中添加

### 方式一：自动添加（推荐）

1. 访问应用并连接钱包
2. 系统会自动提示添加网络
3. 点击"确认"即可

### 方式二：手动添加

1. 打开 MetaMask
2. 点击网络下拉菜单
3. 点击"添加网络"
4. 点击"手动添加网络"
5. 填入以下信息：

| 字段 | 值 |
|------|-----|
| 网络名称 | Injective Mainnet |
| 新的 RPC URL | https://sentry.evm-rpc.injective.network |
| 链 ID | 1776 |
| 货币符号 | INJ |
| 区块浏览器 URL | https://blockscout.injective.network |

6. 点击"保存"

## 🔧 编程配置

### JavaScript/Web3

```javascript
const INJECTIVE_CONFIG = {
    chainId: "0x6F0", // 1776 的十六进制
    chainName: "Injective Mainnet",
    nativeCurrency: {
        name: "Injective",
        symbol: "INJ",
        decimals: 18
    },
    rpcUrls: ["https://sentry.evm-rpc.injective.network"],
    blockExplorerUrls: ["https://blockscout.injective.network"]
};

// 添加网络
await window.ethereum.request({
    method: 'wallet_addEthereumChain',
    params: [INJECTIVE_CONFIG]
});
```

### Ethers.js

```javascript
const provider = new ethers.providers.JsonRpcProvider(
    "https://sentry.evm-rpc.injective.network"
);

const network = await provider.getNetwork();
console.log(network.chainId); // 应该输出: 1776
```

## ✅ 验证配置

### 使用诊断工具

访问：http://localhost:3000/network-test.html

点击"检查当前网络"，应该显示：
```json
{
  "name": "unknown",
  "chainId": 1776,
  "chainIdHex": "0x6F0"
}
```

### 浏览器控制台

```javascript
// 检查当前 Chain ID
ethereum.request({ method: 'eth_chainId' })
  .then(chainId => {
    console.log('Chain ID (hex):', chainId);
    console.log('Chain ID (decimal):', parseInt(chainId, 16));
  });

// 应该输出:
// Chain ID (hex): 0x6f0
// Chain ID (decimal): 1776
```

## 🎯 NFT 合约信息

```
合约地址: 0x816070929010a3d202d8a6b89f92bee33b7e8769
网络: Injective Mainnet (Chain ID: 1776)
浏览器: https://blockscout.injective.network/address/0x816070929010a3d202d8a6b89f92bee33b7e8769
```

## 🔄 从旧配置迁移

### 如果你之前添加了错误的网络

1. 打开 MetaMask
2. 点击网络下拉菜单
3. 找到旧的 Injective 网络
4. 点击右侧的"..."菜单
5. 选择"删除"
6. 重新添加正确的网络配置

### 或者编辑现有网络

1. 打开 MetaMask
2. 点击网络下拉菜单
3. 找到 Injective 网络
4. 点击右侧的"..."菜单
5. 选择"编辑"
6. 更新为正确的配置：
   - Chain ID: **1776**
   - RPC URL: **https://sentry.evm-rpc.injective.network**
7. 保存

## 📊 配置对比

| 参数 | ❌ 错误配置 | ✅ 正确配置 |
|------|------------|------------|
| Chain ID | 888 或 232 | **1776** |
| RPC URL | evm.injective.network | **sentry.evm-rpc.injective.network** |
| 网络名称 | Injective | **Injective Mainnet** |

## 🚀 立即测试

### 1. 强制刷新页面
```
Ctrl+Shift+R (Windows/Linux)
Cmd+Shift+R (Mac)
```

### 2. 使用诊断工具
```
http://localhost:3000/network-test.html
```

### 3. 切换到正确网络
- 点击"切换到 Injective"按钮
- 确认 Chain ID 显示为 **1776**

### 4. 测试主应用
```
http://localhost:3000/index.html
```

## 🔍 常见问题

### Q: 为什么是 1776？

A: 这是 Injective Mainnet 的官方 EVM Chain ID。

### Q: 之前的 888 或 232 是什么？

A: 这些可能是：
- 测试网的 Chain ID
- 不同网络层的 ID
- 过时的配置

正确的主网配置是 **1776**。

### Q: RPC URL 为什么要用 sentry 前缀？

A: `sentry.evm-rpc.injective.network` 是官方推荐的 RPC 端点，提供更好的稳定性和性能。

### Q: 我的应用仍然报错怎么办？

A: 请按以下步骤操作：
1. 清除浏览器缓存
2. 强制刷新页面 (Ctrl+Shift+R)
3. 在 MetaMask 中切换到 Injective Mainnet
4. 确认 Chain ID 是 1776
5. 使用诊断工具验证

## 📚 参考资源

- [Injective 官方文档](https://docs.injective.network/)
- [区块浏览器](https://blockscout.injective.network/)
- [RPC 端点状态](https://status.injective.network/)

## ✅ 检查清单

- [ ] MetaMask 已安装
- [ ] Injective Mainnet 已添加
- [ ] Chain ID 设置为 1776
- [ ] RPC URL 设置为 https://sentry.evm-rpc.injective.network
- [ ] 可以在诊断工具中看到正确的网络信息
- [ ] 主应用可以正常连接钱包

---

**现在配置是 100% 正确的！** 🎉

**立即测试：** http://localhost:3000/network-test.html
