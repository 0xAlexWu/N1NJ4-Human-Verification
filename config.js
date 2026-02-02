// 配置文件 - N1NJ4 Human Verification

const config = {
    // NFT 合约配置
    nft: {
        contractAddress: "0x816070929010a3d202d8a6b89f92bee33b7e8769",
        name: "N1NJ4:Origin",
        blockchain: "Injective",
        explorerUrl: "https://blockscout.injective.network/address/0x816070929010a3d202d8a6b89f92bee33b7e8769"
    },

    // 网络配置
    networks: {
        injective: {
            chainId: "0x6F0", // 1776 的十六进制
            chainIdDecimal: 1776,
            chainName: "Injective Mainnet",
            nativeCurrency: {
                name: "Injective",
                symbol: "INJ",
                decimals: 18
            },
            rpcUrls: [
                "https://sentry.evm-rpc.injective.network"
            ],
            blockExplorerUrls: [
                "https://blockscout.injective.network"
            ]
        },
        injectiveTestnet: {
            chainId: "0x1388", // 888 的十六进制（测试网）
            chainName: "Injective Testnet",
            nativeCurrency: {
                name: "Injective",
                symbol: "INJ",
                decimals: 18
            },
            rpcUrls: [
                "https://testnet.evm.injective.network"
            ],
            blockExplorerUrls: [
                "https://testnet.explorer.injective.network"
            ]
        }
    },

    // API 配置
    api: {
        endpoint: "http://localhost:3000/api",
        timeout: 30000, // 30 秒
        retryAttempts: 3
    },

    // WebAuthn 配置
    webauthn: {
        rpName: "N1NJ4 Human Verification",
        timeout: 60000, // 60 秒
        authenticatorSelection: {
            authenticatorAttachment: "platform",
            requireResidentKey: true,
            residentKey: "required",
            userVerification: "required"
        }
    },

    // UI 配置
    ui: {
        toastDuration: 3000, // 3 秒
        animationDuration: 600, // 0.6 秒
        theme: {
            primary: "#000000",
            accent: "#4F46E5",
            success: "#10B981",
            error: "#EF4444",
            warning: "#F59E0B"
        }
    },

    // 开发模式
    development: {
        enableDebugLogs: true,
        mockNFT: false, // 是否模拟 NFT 持有
        skipNetworkCheck: false
    }
};

// 导出配置（浏览器环境）
if (typeof window !== 'undefined') {
    window.APP_CONFIG = config;
}

// 导出配置（Node.js 环境）
if (typeof module !== 'undefined' && module.exports) {
    module.exports = config;
}
