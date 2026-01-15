# 🔐 Digital Signature Browser Extension

A powerful browser extension for Chrome/Edge that enables RSA digital signature creation and verification directly from your browser toolbar.

![Extension Icon](icons/icon128.png)

## 📦 Installation

### Chrome / Edge Installation

1. **Download or Clone** this repository to your local machine

2. **Open Extension Management**:
   - **Chrome**: Navigate to `chrome://extensions/`
   - **Edge**: Navigate to `edge://extensions/`

3. **Enable Developer Mode**:
   - Toggle the "Developer mode" switch in the top-right corner

4. **Load the Extension**:
   - Click "Load unpacked"
   - Select the `Cryptography` folder (this directory)
   - The extension icon should appear in your browser toolbar

5. **Pin the Extension** (Optional):
   - Click the puzzle piece icon in your toolbar
   - Find "Digital Signature Tool - RSA Cryptography"
   - Click the pin icon to keep it visible

## ✨ Features

### 🔑 Key Generation
- Generate RSA key pairs (2048, 3072, or 4096 bits)
- Automatic key storage in browser
- Export keys in PEM format
- Copy to clipboard or download

### ✍️ File Signing
- Sign any file with your private key
- SHA-256 hashing for integrity
- Base64-encoded signatures
- Export signatures for sharing

### ✅ Signature Verification
- Verify file authenticity with public key
- Instant validation feedback
- Detect file tampering
- Visual success/failure indicators

## 🚀 Quick Start

### 1. Generate Your Keys

1. Click the extension icon in your toolbar
2. Go to the **Keys** tab
3. Select your desired key size (2048 bits recommended)
4. Click **Generate Keys**
5. Save both keys securely:
   - **Public Key**: Share with others
   - **Private Key**: Keep secret!

### 2. Sign a File

1. Go to the **Sign** tab
2. Click "Choose file..." and select your file
3. Paste your private key (auto-filled if you generated keys)
4. Click **Sign File**
5. Copy or download the signature
6. Share the file + signature + public key

### 3. Verify a Signature

1. Go to the **Verify** tab
2. Select the original file
3. Paste the signature
4. Paste the signer's public key
5. Click **Verify**
6. Check the result:
   - ✅ **Green**: Valid signature
   - ❌ **Red**: Invalid signature

## 🔒 Security Features

- **100% Local Processing**: All cryptographic operations happen in your browser
- **No Network Requests**: Your keys and files never leave your device
- **Secure Storage**: Keys stored using Chrome's secure storage API
- **Industry Standard**: RSA encryption with SHA-256 hashing

## 📋 Use Cases

- **Software Distribution**: Sign releases to prove authenticity
- **Document Verification**: Ensure documents haven't been altered
- **Code Signing**: Verify integrity of code files
- **File Sharing**: Prove file ownership and integrity
- **Legal Documents**: Add non-repudiation to contracts

## 🛠️ Technical Details

### Technologies Used
- **Manifest V3**: Latest Chrome extension standard
- **JSEncrypt**: RSA encryption library
- **Web Crypto API**: SHA-256 hashing
- **Chrome Storage API**: Secure key storage

### File Structure
```
Cryptography/
├── manifest.json          # Extension configuration
├── popup.html            # Extension popup UI
├── popup.css             # Popup styling
├── popup.js              # Extension logic
├── lib/
│   └── jsencrypt.min.js  # RSA library
├── icons/
│   ├── icon16.png        # 16x16 icon
│   ├── icon48.png        # 48x48 icon
│   └── icon128.png       # 128x128 icon
├── index.html            # Standalone web version
├── styles.css            # Web version styling
├── script.js             # Web version logic
└── README.md             # Documentation
```

### How It Works

1. **Key Generation**:
   - Uses JSEncrypt to generate RSA key pairs
   - Keys stored securely in Chrome storage
   - Exported in PEM format

2. **File Signing**:
   - File read as ArrayBuffer
   - SHA-256 hash calculated
   - Hash signed with RSA private key
   - Signature encoded in base64

3. **Verification**:
   - File hashed with SHA-256
   - Signature decrypted with RSA public key
   - Hashes compared for match

## 🎨 Features

- **Modern UI**: Beautiful gradient design with smooth animations
- **Compact**: Optimized for extension popup (450px width)
- **Responsive**: Scrollable content for all screen sizes
- **Toast Notifications**: Clear feedback for all actions
- **Auto-save**: Keys automatically saved and restored

## 🔐 Best Practices

### Key Management
1. **Never share your private key**
2. **Backup your keys** in a secure location
3. **Use strong key sizes** (2048+ bits)
4. **Rotate keys periodically** for maximum security

### Signing Files
1. **Sign important files** before distribution
2. **Include timestamp** information when sharing
3. **Provide public key** through trusted channels
4. **Document your signing process**

### Verifying Signatures
1. **Always verify** before trusting files
2. **Ensure correct public key** from trusted source
3. **Be cautious** of invalid signatures
4. **Verify file integrity** after download

## 🌐 Standalone Web Version

This extension also includes a standalone web version (`index.html`) that can be used without installing the extension:

1. Open `index.html` in any modern browser
2. Full-featured version with larger interface
3. Same security guarantees (100% local)
4. Includes animated particles and enhanced UI

## 📝 Permissions

The extension requires minimal permissions:
- **storage**: To save your generated keys locally

No network permissions are required - your data stays private!

## 🐛 Troubleshooting

### Extension Not Loading
- Ensure Developer Mode is enabled
- Check that all files are present in the folder
- Try reloading the extension

### Keys Not Saving
- Check browser storage permissions
- Clear extension storage and regenerate keys
- Ensure you're not in incognito mode

### Signature Verification Failing
- Verify you're using the correct public key
- Ensure the file hasn't been modified
- Check that the signature matches the file

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests
- Improve documentation

## 📄 License

This project is open source and available for educational and personal use.

## ⚠️ Disclaimer

This tool implements industry-standard cryptographic algorithms but should be audited before use in critical security applications. Use at your own risk.

---

**Made with ❤️ for secure digital signatures**

🔒 Your security is our priority - All operations are performed locally in your browser.

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Review the documentation
3. Open an issue on GitHub

---

**Version**: 1.0.0  
**Last Updated**: January 2026
