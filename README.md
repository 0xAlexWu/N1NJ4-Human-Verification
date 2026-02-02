# N1NJ4 Human Verification

A decentralized human verification system built on Injective Network, combining NFT ownership verification with Passkey (WebAuthn) authentication to create Soulbound Token credentials.

![World App Style](https://img.shields.io/badge/Design-World%20App%20Style-0052FF)
![Injective](https://img.shields.io/badge/Network-Injective-00C853)
![WebAuthn](https://img.shields.io/badge/Auth-Passkey-0052FF)

## ✨ Features

- **NFT Verification**: Detects N1NJ4:Origin NFT ownership on Injective Network
- **Passkey Authentication**: WebAuthn-based biometric authentication
- **Soulbound Token Binding**: Creates immutable credential binding between wallet address and Passkey
- **World App Design**: Clean, modern UI following Worldcoin's design principles
- **Mobile Responsive**: Optimized for all screen sizes
- **Demo Mode**: Try the binding functionality even without NFT ownership

## 🎨 Design Philosophy

Following **Worldcoin World App** color scheme:
- **High Contrast** - 80%+ neutral white/light gray backgrounds
- **World Blue** (#0052FF) - Primary CTA and brand color
- **Functional Colors** - Success (#00C853), Warning (#FFA726), Error (#F44336)
- **Minimal Gradients** - Only for brand elements (logo, placeholders)

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- MetaMask browser extension
- Injective Network configuration in MetaMask

### Installation

```bash
# Clone the repository
git clone https://github.com/injective-labs/N1NJ4-Human-Verification.git
cd N1NJ4-Human-Verification

# No npm dependencies needed for core demo!
# Start the simple server
node simple-server.js

# Or use the convenience script
chmod +x start.sh
./start.sh
```

### Access the Application

Open your browser and navigate to:
```
http://localhost:3000
```

## 🔧 Configuration

### Injective Network Setup

The application automatically configures MetaMask with:

- **Chain ID**: 1776 (0x6F0)
- **Network Name**: Injective Mainnet
- **RPC URL**: https://sentry.evm-rpc.injective.network
- **Block Explorer**: https://blockscout.injective.network
- **Currency Symbol**: INJ

### NFT Contract

- **Contract Address**: `0x816070929010a3d202d8a6b89f92bee33b7e8769`
- **NFT Name**: N1NJ4:Origin
- **Standard**: ERC721

## 📖 How It Works

### 1. Connect Wallet
Connect your MetaMask wallet and automatically switch to Injective Network.

### 2. NFT Detection
The app verifies if your wallet holds the N1NJ4:Origin NFT:
- ✅ **NFT Detected**: Shows your NFT with image and metadata
- ⚠️ **No NFT**: Enters demo mode (still allows binding for testing)

### 3. Passkey Binding
Click "Bind as Soulbound Token" to:
- Create a WebAuthn Passkey credential
- Bind it to your wallet address
- Generate a verification record with transaction hash

### 4. Verification Complete
Receive your **N1NJ4 PASSPORT** with:
- Human Verification stamp
- Bind date
- Wallet address
- Passkey ID
- Transaction hash

## 🏗️ Architecture

```
┌─────────────────────────────────────────────┐
│           Frontend (Vanilla JS)             │
│  ┌─────────┐  ┌──────────┐  ┌────────────┐ │
│  │ MetaMask│  │ Ethers.js│  │  WebAuthn  │ │
│  └─────────┘  └──────────┘  └────────────┘ │
└─────────────────────────────────────────────┘
                     │
                     ↓
┌─────────────────────────────────────────────┐
│      Backend (Node.js Simple Server)       │
│  ┌─────────────────────────────────────┐   │
│  │   RESTful API + Static File Server │   │
│  └─────────────────────────────────────┘   │
└─────────────────────────────────────────────┘
                     │
                     ↓
┌─────────────────────────────────────────────┐
│       Data Storage (bindings.json)          │
│  {                                          │
│    "address": "0x...",                      │
│    "passkeyId": "...",                      │
│    "timestamp": 1234567890,                 │
│    "txHash": "0x..."                        │
│  }                                          │
└─────────────────────────────────────────────┘
```

## 📁 Project Structure

```
N1NJ4-Human-Verification/
├── index.html              # Main UI
├── app.js                  # Frontend logic
├── styles.css              # World App styling
├── simple-server.js        # Backend server
├── bindings.json           # Storage (auto-generated)
├── config.js               # Configuration
├── start.sh                # Startup script
├── README.md               # This file
└── docs/
    ├── WORLD_APP_COLORS.md     # Color scheme documentation
    ├── PROJECT_STRUCTURE.md    # Detailed structure
    ├── QUICKSTART.md           # Quick start guide
    └── INJECTIVE_SETUP.md      # Network setup guide
```

## 🛠️ API Endpoints

### POST `/api/bind`
Bind a Passkey to a wallet address.

**Request Body:**
```json
{
  "address": "0x...",
  "passkeyId": "...",
  "credentialId": "...",
  "publicKey": "...",
  "timestamp": 1234567890,
  "txHash": "0x..."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Binding successful"
}
```

### GET `/api/binding/:address`
Query binding record by wallet address.

**Response:**
```json
{
  "success": true,
  "data": {
    "address": "0x...",
    "passkeyId": "...",
    "timestamp": 1234567890,
    "txHash": "0x..."
  }
}
```

### GET `/api/bindings`
Get all binding records.

### DELETE `/api/binding/:address`
Delete a binding record (for testing).

### GET `/api/health`
Health check endpoint.

## 🎯 Technology Stack

- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **Web3**: Ethers.js v5.7.2
- **Authentication**: WebAuthn (Passkey)
- **Blockchain**: Injective Network (EVM Compatible)
- **Backend**: Node.js (native `http` module)
- **Storage**: JSON file (demo purposes)

## 🔐 Security Features

- **WebAuthn/FIDO2**: Industry-standard biometric authentication
- **Platform Authenticator**: Requires device-bound credentials
- **User Verification**: Mandatory biometric/PIN verification
- **Resident Keys**: Credentials stored on device
- **No Server-Side Secrets**: Passkey verification happens client-side

## 🌐 Browser Compatibility

- ✅ Chrome/Edge 67+
- ✅ Firefox 60+
- ✅ Safari 13+
- ✅ Mobile Chrome (Android)
- ✅ Mobile Safari (iOS 14+)

Requires:
- WebAuthn support
- Platform authenticator (Face ID, Touch ID, Windows Hello, etc.)

## 📱 Mobile Support

Fully responsive design with:
- Touch-optimized buttons
- Mobile-friendly spacing
- Adaptive typography
- Biometric authentication (Face ID/Touch ID)

## 🐛 Troubleshooting

### MetaMask Network Issues
If you see "underlying network changed" errors:
1. Manually add Injective network to MetaMask
2. Ensure Chain ID is exactly 1776
3. Use RPC URL: `https://sentry.evm-rpc.injective.network`

### Passkey Creation Failed
- Ensure your device has a platform authenticator
- Check browser permissions for WebAuthn
- Try using a different browser
- For mobile: ensure biometrics are enabled

### NFT Not Detected
The app will automatically enter demo mode, allowing you to test the binding functionality.

## 📄 License

MIT License - See LICENSE file for details

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For issues and questions:
- Open an issue on GitHub
- Join the Injective community

## 🔗 Links

- [Injective Network](https://injective.com)
- [Blockscout Explorer](https://blockscout.injective.network)
- [NFT Contract](https://blockscout.injective.network/address/0x816070929010a3d202d8a6b89f92bee33b7e8769)
- [WebAuthn Guide](https://webauthn.guide)

---

**Built with ❤️ for the Injective ecosystem**

**Design inspired by Worldcoin's World App** 🌍
