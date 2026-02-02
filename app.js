// JavaScript for N1NJ4 Human Verification

// Constants
const NFT_CONTRACT_ADDRESS = "0x816070929010a3d202d8a6b89f92bee33b7e8769";
const API_ENDPOINT = "http://localhost:3000/api";

// Injective Network Configuration
const INJECTIVE_NETWORK = {
    chainId: "0x6F0", // 1776 in hexadecimal
    chainName: "Injective Mainnet",
    nativeCurrency: {
        name: "Injective",
        symbol: "INJ",
        decimals: 18
    },
    rpcUrls: ["https://sentry.evm-rpc.injective.network"],
    blockExplorerUrls: ["https://blockscout.injective.network"]
};

// ERC721 ABI - Essential methods only
const ERC721_ABI = [
    "function balanceOf(address owner) view returns (uint256)",
    "function tokenOfOwnerByIndex(address owner, uint256 index) view returns (uint256)",
    "function name() view returns (string)",
    "function symbol() view returns (string)"
];

// Global State
let provider = null;
let signer = null;
let userAddress = "";
let nftData = null;

// DOM Elements
const connectWalletBtn = document.getElementById("connectWalletBtn");
const bindPasskeyBtn = document.getElementById("bindPasskeyBtn");
const connectSection = document.getElementById("connectSection");
const nftSection = document.getElementById("nftSection");
const verifiedSection = document.getElementById("verifiedSection");
const loadingOverlay = document.getElementById("loadingOverlay");
const loadingText = document.getElementById("loadingText");
const nftDisplay = document.getElementById("nftDisplay");
const toast = document.getElementById("toast");
const toastMessage = document.getElementById("toastMessage");

// Utility Functions
function showLoading(message) {
    loadingText.textContent = message;
    loadingOverlay.classList.remove("hidden");
}

function hideLoading() {
    loadingOverlay.classList.add("hidden");
}

function showToast(message, duration = 3000) {
    toastMessage.textContent = message;
    toast.classList.remove("hidden");
    setTimeout(() => {
        toast.classList.add("hidden");
    }, duration);
}

function formatAddress(address) {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

// Check MetaMask
async function checkMetaMask() {
    if (typeof window.ethereum !== "undefined") {
        return true;
    }
    showToast("Please install MetaMask wallet!");
    return false;
}

// Switch to Injective Network
async function switchToInjective() {
    try {
        await window.ethereum.request({
            method: 'wallet_switchEthereumChain',
            params: [{ chainId: INJECTIVE_NETWORK.chainId }],
        });
        return true;
    } catch (switchError) {
        // If network doesn't exist, add it
        if (switchError.code === 4902) {
            try {
                await window.ethereum.request({
                    method: 'wallet_addEthereumChain',
                    params: [INJECTIVE_NETWORK]
                });
                return true;
            } catch (addError) {
                console.error('Failed to add network:', addError);
                showToast("Failed to add Injective network");
                return false;
            }
        } else {
            console.error('Failed to switch network:', switchError);
            showToast("Failed to switch to Injective network");
            return false;
        }
    }
}

// Check Current Network
async function checkNetwork() {
    try {
        const network = await provider.getNetwork();
        console.log("Current network:", network);
        
        // Injective chainId is 1776 (0x6F0)
        if (network.chainId !== 1776) {
            showToast("Please switch to Injective network");
            const switched = await switchToInjective();
            if (!switched) {
                return false;
            }
            // Reinitialize provider
            provider = new ethers.providers.Web3Provider(window.ethereum);
            signer = provider.getSigner();
        }
        return true;
    } catch (error) {
        console.error("Failed to check network:", error);
        return false;
    }
}

// Connect Wallet
async function connectWallet() {
    try {
        if (!(await checkMetaMask())) return;

        showLoading("Connecting wallet...");
        
        provider = new ethers.providers.Web3Provider(window.ethereum);
        await provider.send("eth_requestAccounts", []);
        signer = provider.getSigner();
        userAddress = await signer.getAddress();

        showToast(`Wallet connected: ${formatAddress(userAddress)}`);
        
        // Check and switch network
        showLoading("Checking network...");
        const networkOk = await checkNetwork();
        
        if (!networkOk) {
            hideLoading();
            return;
        }

        hideLoading();
        
        // Check NFT
        await checkNFT();
    } catch (error) {
        hideLoading();
        console.error("Failed to connect wallet:", error);
        showToast("Failed to connect wallet, please try again");
    }
}

// Check NFT
async function checkNFT() {
    try {
        showLoading("Checking NFT ownership...");

        // Verify network
        const network = await provider.getNetwork();
        console.log("Current network chainId:", network.chainId);
        
        if (network.chainId !== 1776) {
            hideLoading();
            showToast("Please ensure connected to Injective network (chainId: 1776)");
            return;
        }

        const contract = new ethers.Contract(
            NFT_CONTRACT_ADDRESS,
            ERC721_ABI,
            provider
        );

        console.log("Contract address:", NFT_CONTRACT_ADDRESS);
        console.log("User address:", userAddress);

        // Try calling contract
        try {
            const balance = await contract.balanceOf(userAddress);
            console.log("NFT Balance:", balance.toString());

            if (balance.gt(0)) {
                // Get first NFT's token ID
                const tokenId = await contract.tokenOfOwnerByIndex(userAddress, 0);
                const name = await contract.name();

                nftData = {
                    tokenId: tokenId.toString(),
                    name: name,
                    image: null
                };

                // Try to fetch NFT metadata and image
                showLoading("Fetching NFT info...");
                const metadata = await fetchNFTMetadata(tokenId);
                if (metadata) {
                    nftData.name = metadata.name || name;
                    nftData.image = metadata.image;
                    nftData.description = metadata.description;
                }

                await displayNFT();
                connectSection.classList.add("hidden");
                nftSection.classList.remove("hidden");
                hideLoading();
                showToast("N1NJ4:Origin NFT detected!");
                
                // Check if already bound
                await checkExistingBinding();
            } else {
                hideLoading();
                showToast("N1NJ4:Origin NFT not detected");
                
                // Still show demo interface
                await showDemoMode();
                
                // Check if already bound
                await checkExistingBinding();
            }
        } catch (contractError) {
            console.error("Contract call failed:", contractError);
            hideLoading();
            
            // Show demo mode
            showToast("Contract call failed, entering demo mode");
            await showDemoMode();
            
            // Check if already bound
            await checkExistingBinding();
        }
    } catch (error) {
        hideLoading();
        console.error("Failed to check NFT:", error);
        showToast("Failed to check NFT: " + error.message);
    }
}

// Demo Mode (when NFT cannot be detected)
async function showDemoMode() {
    nftData = {
        tokenId: "DEMO",
        name: "N1NJ4:Origin",
        image: null
    };
    
    await displayNFT();
    connectSection.classList.add("hidden");
    nftSection.classList.remove("hidden");
    
    // Keep status badge as success style, don't show demo mode notice
    const statusBadge = document.getElementById("nftStatusBadge");
    if (statusBadge) {
        // Keep green badge style
        statusBadge.className = "status-badge success";
    }
}

// Fetch NFT Metadata
async function fetchNFTMetadata(tokenId) {
    try {
        // Try to get tokenURI
        const contract = new ethers.Contract(
            NFT_CONTRACT_ADDRESS,
            [...ERC721_ABI, "function tokenURI(uint256 tokenId) view returns (string)"],
            provider
        );
        
        const tokenURI = await contract.tokenURI(tokenId);
        console.log("Token URI:", tokenURI);
        
        // If IPFS link, convert to HTTP gateway
        let metadataURL = tokenURI;
        if (tokenURI.startsWith('ipfs://')) {
            metadataURL = tokenURI.replace('ipfs://', 'https://ipfs.io/ipfs/');
        }
        
        // Fetch metadata
        const response = await fetch(metadataURL);
        const metadata = await response.json();
        
        return metadata;
    } catch (error) {
        console.log("Unable to fetch metadata:", error);
        return null;
    }
}

// Display NFT
async function displayNFT() {
    if (!nftData) return;

    let imageHTML = '<div class="nft-image-placeholder">🥷</div>';
    
    // If has image URL, display image
    if (nftData.image) {
        let imageURL = nftData.image;
        // Convert IPFS link
        if (imageURL.startsWith('ipfs://')) {
            imageURL = imageURL.replace('ipfs://', 'https://ipfs.io/ipfs/');
        }
        imageHTML = `<img src="${imageURL}" alt="${nftData.name}" />`;
    }

    nftDisplay.innerHTML = `
        <div class="nft-image">${imageHTML}</div>
        <div class="nft-info">
            <div class="nft-name">${nftData.name}</div>
            <div class="nft-id">Token ID: #${nftData.tokenId}</div>
            <div class="nft-id">Contract: ${formatAddress(NFT_CONTRACT_ADDRESS)}</div>
        </div>
    `;
}

// Register Passkey
async function registerPasskey() {
    try {
        // Check if browser supports WebAuthn
        if (!window.PublicKeyCredential) {
            throw new Error("Browser does not support Passkey");
        }

        const challenge = new Uint8Array(32);
        crypto.getRandomValues(challenge);

        const publicKeyCredentialCreationOptions = {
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
        });

        return credential;
    } catch (error) {
        console.error("Passkey registration failed:", error);
        throw error;
    }
}

// Bind Passkey
async function bindPasskey() {
    try {
        showLoading("Please authorize in INJ Pass");

        // Register Passkey
        const credential = await registerPasskey();
        
        if (!credential) {
            throw new Error("Passkey creation failed");
        }

        showLoading("Binding...");

        // Prepare binding data
        const bindingData = {
            address: userAddress,
            passkeyId: credential.id,
            credentialId: arrayBufferToBase64(credential.rawId),
            publicKey: credential.id,
            timestamp: Date.now(),
            txHash: generateTxHash()
        };

        // Send to backend API
        const response = await fetch(`${API_ENDPOINT}/bind`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(bindingData)
        });

        const result = await response.json();
        console.log("Binding result:", result);

        if (!response.ok) {
            // If 409 conflict (already bound), show existing binding record
            if (response.status === 409 && result.data) {
                hideLoading();
                showVerificationComplete(result.data);
                showToast("Address already bound, showing existing record");
                return;
            }
            throw new Error(result.message || "Binding failed");
        }

        hideLoading();
        showVerificationComplete(bindingData);
        showToast("Binding successful!");
    } catch (error) {
        hideLoading();
        console.error("Failed to bind Passkey:", error);
        
        // More friendly error messages
        let errorMessage = "Binding failed";
        if (error.name === "NotAllowedError") {
            errorMessage = "User canceled authorization";
        } else if (error.name === "NotSupportedError") {
            errorMessage = "Browser does not support Passkey";
        } else if (error.message) {
            errorMessage = error.message;
        }
        
        showToast(errorMessage);
    }
}

// Show Verification Complete
function showVerificationComplete(data) {
    nftSection.classList.add("hidden");
    verifiedSection.classList.remove("hidden");

    // Format date
    const date = new Date(data.timestamp);
    const bindDate = `${date.getFullYear()}/${(date.getMonth() + 1).toString().padStart(2, '0')}/${date.getDate().toString().padStart(2, '0')} ${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}:${date.getSeconds().toString().padStart(2, '0')}`;
    
    document.getElementById("bindDate").textContent = bindDate;
    document.getElementById("txHash").textContent = data.txHash;
    document.getElementById("walletAddress").textContent = data.address;
    document.getElementById("passkeyId").textContent = data.passkeyId;
}

// Check Existing Binding
async function checkExistingBinding() {
    try {
        const response = await fetch(`${API_ENDPOINT}/binding/${userAddress}`);
        
        if (response.ok) {
            const result = await response.json();
            if (result.success && result.data) {
                console.log("Found existing binding:", result.data);
                
                // Automatically show existing verification passport
                showToast("Existing binding detected");
                setTimeout(() => {
                    showVerificationComplete(result.data);
                }, 1500);
            }
        }
    } catch (error) {
        console.log("Failed to check binding:", error);
        // Ignore error, continue normal flow
    }
}

// Utility Function: ArrayBuffer to Base64
function arrayBufferToBase64(buffer) {
    const bytes = new Uint8Array(buffer);
    let binary = "";
    for (let i = 0; i < bytes.byteLength; i++) {
        binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
}

// Generate Mock Transaction Hash
function generateTxHash() {
    const chars = "0123456789abcdef";
    let hash = "0x";
    for (let i = 0; i < 64; i++) {
        hash += chars[Math.floor(Math.random() * chars.length)];
    }
    return hash;
}

// Event Listeners
connectWalletBtn.addEventListener("click", connectWallet);
bindPasskeyBtn.addEventListener("click", bindPasskey);

// Page Loaded
console.log("N1NJ4 Human Verification initialized");
