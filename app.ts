// TypeScript for N1NJ4 Human Verification

// 类型定义
interface NFTData {
    tokenId: string;
    name: string;
    image?: string;
}

interface BindingRecord {
    address: string;
    passkeyId: string;
    credentialId: string;
    publicKey: string;
    timestamp: number;
    txHash: string;
}

// 常量
const NFT_CONTRACT_ADDRESS = "0x816070929010a3d202d8a6b89f92bee33b7e8769";
const API_ENDPOINT = "http://localhost:3000/api";

// ERC721 ABI - 仅包含必需方法
const ERC721_ABI = [
    "function balanceOf(address owner) view returns (uint256)",
    "function tokenOfOwnerByIndex(address owner, uint256 index) view returns (uint256)",
    "function name() view returns (string)",
    "function symbol() view returns (string)"
];

// 全局状态
let provider: any = null;
let signer: any = null;
let userAddress: string = "";
let nftData: NFTData | null = null;

// DOM 元素
const connectWalletBtn = document.getElementById("connectWalletBtn") as HTMLButtonElement;
const bindPasskeyBtn = document.getElementById("bindPasskeyBtn") as HTMLButtonElement;
const connectSection = document.getElementById("connectSection") as HTMLDivElement;
const nftSection = document.getElementById("nftSection") as HTMLDivElement;
const verifiedSection = document.getElementById("verifiedSection") as HTMLDivElement;
const loadingOverlay = document.getElementById("loadingOverlay") as HTMLDivElement;
const loadingText = document.getElementById("loadingText") as HTMLParagraphElement;
const nftDisplay = document.getElementById("nftDisplay") as HTMLDivElement;
const toast = document.getElementById("toast") as HTMLDivElement;
const toastMessage = document.getElementById("toastMessage") as HTMLSpanElement;

// 工具函数
function showLoading(message: string) {
    loadingText.textContent = message;
    loadingOverlay.classList.remove("hidden");
}

function hideLoading() {
    loadingOverlay.classList.add("hidden");
}

function showToast(message: string, duration: number = 3000) {
    toastMessage.textContent = message;
    toast.classList.remove("hidden");
    setTimeout(() => {
        toast.classList.add("hidden");
    }, duration);
}

function formatAddress(address: string): string {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

// 检查 MetaMask
async function checkMetaMask(): Promise<boolean> {
    if (typeof (window as any).ethereum !== "undefined") {
        return true;
    }
    showToast("请安装 MetaMask 钱包！");
    return false;
}

// 连接钱包
async function connectWallet() {
    try {
        if (!(await checkMetaMask())) return;

        showLoading("连接钱包中...");
        
        provider = new (window as any).ethers.providers.Web3Provider((window as any).ethereum);
        await provider.send("eth_requestAccounts", []);
        signer = provider.getSigner();
        userAddress = await signer.getAddress();

        hideLoading();
        showToast(`钱包已连接: ${formatAddress(userAddress)}`);

        // 检查 NFT
        await checkNFT();
    } catch (error: any) {
        hideLoading();
        console.error("连接钱包失败:", error);
        showToast("连接钱包失败，请重试");
    }
}

// 检查 NFT
async function checkNFT() {
    try {
        showLoading("检查 NFT 持有情况...");

        const contract = new (window as any).ethers.Contract(
            NFT_CONTRACT_ADDRESS,
            ERC721_ABI,
            provider
        );

        const balance = await contract.balanceOf(userAddress);
        console.log("NFT Balance:", balance.toString());

        if (balance.gt(0)) {
            // 获取第一个 NFT 的 token ID
            const tokenId = await contract.tokenOfOwnerByIndex(userAddress, 0);
            const name = await contract.name();

            nftData = {
                tokenId: tokenId.toString(),
                name: name
            };

            displayNFT();
            connectSection.classList.add("hidden");
            nftSection.classList.remove("hidden");
            hideLoading();
            showToast("检测到 N1NJ4:Origin NFT！");
        } else {
            hideLoading();
            showToast("未检测到 N1NJ4:Origin NFT");
        }
    } catch (error: any) {
        hideLoading();
        console.error("检查 NFT 失败:", error);
        showToast("检查 NFT 失败，请确认网络连接");
    }
}

// 显示 NFT
function displayNFT() {
    if (!nftData) return;

    nftDisplay.innerHTML = `
        <div class="nft-image">🥷</div>
        <div class="nft-info">
            <div class="nft-name">${nftData.name}</div>
            <div class="nft-id">Token ID: #${nftData.tokenId}</div>
            <div class="nft-id">Contract: ${formatAddress(NFT_CONTRACT_ADDRESS)}</div>
        </div>
    `;
}

// Passkey 注册
async function registerPasskey(): Promise<any> {
    try {
        // 检查浏览器是否支持 WebAuthn
        if (!window.PublicKeyCredential) {
            throw new Error("浏览器不支持 Passkey");
        }

        const challenge = new Uint8Array(32);
        crypto.getRandomValues(challenge);

        const publicKeyCredentialCreationOptions: PublicKeyCredentialCreationOptions = {
            challenge: challenge,
            rp: {
                name: "N1NJ4 Human Verification",
                id: window.location.hostname
            },
            user: {
                id: new TextEncoder().encode(userAddress),
                name: userAddress,
                displayName: formatAddress(userAddress)
            },
            pubKeyCredParams: [
                { alg: -7, type: "public-key" },  // ES256
                { alg: -257, type: "public-key" } // RS256
            ],
            authenticatorSelection: {
                authenticatorAttachment: "platform",
                requireResidentKey: true,
                residentKey: "required",
                userVerification: "required"
            },
            timeout: 60000,
            attestation: "direct"
        };

        const credential = await navigator.credentials.create({
            publicKey: publicKeyCredentialCreationOptions
        }) as PublicKeyCredential;

        return credential;
    } catch (error: any) {
        console.error("Passkey 注册失败:", error);
        throw error;
    }
}

// 绑定 Passkey
async function bindPasskey() {
    try {
        showLoading("创建 Passkey 中...");

        // 注册 Passkey
        const credential = await registerPasskey();
        
        if (!credential) {
            throw new Error("Passkey 创建失败");
        }

        showLoading("绑定中...");

        // 准备绑定数据
        const bindingData: BindingRecord = {
            address: userAddress,
            passkeyId: credential.id,
            credentialId: arrayBufferToBase64(credential.rawId),
            publicKey: credential.id, // 简化处理
            timestamp: Date.now(),
            txHash: generateTxHash()
        };

        // 发送到后端 API
        const response = await fetch(`${API_ENDPOINT}/bind`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(bindingData)
        });

        if (!response.ok) {
            throw new Error("绑定失败");
        }

        const result = await response.json();
        console.log("绑定结果:", result);

        hideLoading();
        showVerificationComplete(bindingData);
        showToast("绑定成功！");
    } catch (error: any) {
        hideLoading();
        console.error("绑定 Passkey 失败:", error);
        showToast("绑定失败: " + error.message);
    }
}

// 显示验证完成
function showVerificationComplete(data: BindingRecord) {
    nftSection.classList.add("hidden");
    verifiedSection.classList.remove("hidden");

    const bindDate = new Date(data.timestamp).toLocaleString("zh-CN");
    document.getElementById("bindDate")!.textContent = bindDate;
    document.getElementById("txHash")!.textContent = data.txHash;
    document.getElementById("walletAddress")!.textContent = data.address;
    document.getElementById("passkeyId")!.textContent = formatAddress(data.passkeyId);
}

// 工具函数：ArrayBuffer 转 Base64
function arrayBufferToBase64(buffer: ArrayBuffer): string {
    const bytes = new Uint8Array(buffer);
    let binary = "";
    for (let i = 0; i < bytes.byteLength; i++) {
        binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
}

// 生成模拟交易哈希
function generateTxHash(): string {
    const chars = "0123456789abcdef";
    let hash = "0x";
    for (let i = 0; i < 64; i++) {
        hash += chars[Math.floor(Math.random() * chars.length)];
    }
    return hash;
}

// 事件监听
connectWalletBtn.addEventListener("click", connectWallet);
bindPasskeyBtn.addEventListener("click", bindPasskey);

// 页面加载完成
console.log("N1NJ4 Human Verification 初始化完成");
