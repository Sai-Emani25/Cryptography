# 🔐 Digital Signature Tool - RSA Cryptography

A beautiful, modern web application for creating and verifying digital signatures using RSA asymmetric encryption.

## ✨ Features

### 🔑 Key Generation
- Generate RSA key pairs with configurable key sizes (2048, 3072, or 4096 bits)
- Export public and private keys in PEM format
- Copy keys to clipboard or download as files
- Secure client-side key generation

### ✍️ File Signing
- Sign any file using your private key
- SHA-256 hashing for file integrity
- Generate base64-encoded digital signatures
- Display file metadata (name, size, timestamp)
- Export signatures for sharing

### ✅ Signature Verification
- Verify file authenticity using public key
- Detect file tampering or modifications
- Clear visual feedback for valid/invalid signatures
- Support for uploading signature and key files

## 🎨 Design Features

- **Premium UI/UX**: Modern glassmorphism design with smooth animations
- **Dark Theme**: Eye-friendly dark mode with vibrant gradients
- **Responsive**: Works perfectly on desktop, tablet, and mobile devices
- **Interactive**: Smooth transitions, hover effects, and micro-animations
- **Accessible**: Clear visual hierarchy and intuitive navigation

## 🔒 Security

- **100% Client-Side**: All cryptographic operations happen in your browser
- **No Server Communication**: Your keys and files never leave your device
- **Industry Standard**: Uses RSA encryption with SHA-256 hashing
- **Key Sizes**: Support for 2048-bit (recommended), 3072-bit, and 4096-bit keys
- **Input Validation**: All inputs are validated before processing
- **File Size Limits**: 50MB maximum file size for security and performance
- **Error Handling**: Comprehensive error handling prevents security issues

## 🚀 How to Use

### Quick Start
1. Open `index.html` in your web browser
2. No installation or server required - works entirely offline!

### Keyboard Shortcuts
- **Alt+1**: Navigate to Generate Keys tab
- **Alt+2**: Navigate to Sign File tab  
- **Alt+3**: Navigate to Verify Signature tab

### 1. Generate Keys

1. Navigate to the **Generate Keys** tab
2. Select your desired key size (2048 bits recommended for most uses)
3. Click **Generate Key Pair**
4. Save both keys securely:
   - **Public Key**: Share this with others to verify your signatures
   - **Private Key**: Keep this secret! Use it to sign files

### 2. Sign a File

1. Navigate to the **Sign File** tab
2. Select the file you want to sign
3. Paste your private key or upload it from a file
4. Click **Sign File**
5. Copy or download the generated signature
6. Share the file, signature, and your public key with others

### 3. Verify a Signature

1. Navigate to the **Verify Signature** tab
2. Select the original file
3. Paste or upload the signature
4. Paste or upload the signer's public key
5. Click **Verify Signature**
6. Check the verification result:
   - ✅ **Valid**: File is authentic and unmodified
   - ❌ **Invalid**: File has been tampered with or wrong key used

## 🛠️ Technical Details

### Technologies Used

- **HTML5**: Semantic markup and modern web standards
- **CSS3**: Custom properties, gradients, animations, and glassmorphism
- **JavaScript (ES6+)**: Modern async/await, Promises, and Web Crypto API
- **JSEncrypt**: RSA encryption library for key generation and signing
- **Web Crypto API**: SHA-256 hashing for file integrity

### How It Works

1. **Key Generation**:
   - Uses JSEncrypt library to generate RSA key pairs
   - Keys are generated using the Web Crypto API
   - Exported in standard PEM format

2. **File Signing**:
   - File is read as ArrayBuffer
   - SHA-256 hash is calculated from file content
   - Hash is signed using RSA private key
   - Signature is encoded in base64

3. **Signature Verification**:
   - File is read and hashed using SHA-256
   - Signature is decrypted using RSA public key
   - Decrypted hash is compared with calculated hash
   - Match = Valid, No match = Invalid

## 📋 Use Cases

- **Software Distribution**: Sign software releases to prove authenticity
- **Document Verification**: Ensure documents haven't been altered
- **Code Signing**: Verify the integrity of code files
- **Legal Documents**: Add non-repudiation to contracts
- **File Sharing**: Prove file ownership and integrity

## 🔐 Best Practices

1. **Keep Private Keys Secure**:
   - Never share your private key
   - Store it in a secure location
   - Consider encrypting it with a password

2. **Key Size Selection**:
   - 2048 bits: Good for most purposes
   - 3072 bits: Enhanced security
   - 4096 bits: Maximum security (slower)

3. **Signature Distribution**:
   - Always share signature with the original file
   - Include your public key or publish it in a trusted location
   - Consider adding timestamp information

4. **Verification**:
   - Always verify signatures before trusting files
   - Ensure you have the correct public key
   - Be cautious of invalid signatures

## 🌐 Browser Compatibility

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Opera (latest)

Requires modern browser with Web Crypto API support.

## 📄 License

This project is open source and available for educational and personal use.

## 🤝 Contributing

Feel free to fork, modify, and improve this tool. Suggestions and contributions are welcome!

## ⚠️ Disclaimer

This tool is provided for educational and personal use. While it implements industry-standard cryptographic algorithms, it should not be used for critical security applications without proper security audit and testing.

---

**Made with ❤️ using modern web technologies**

🔒 Your security is our priority - All operations are performed locally in your browser.
