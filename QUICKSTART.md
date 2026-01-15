# Quick Start Guide - Digital Signature Tool

## 🚀 Getting Started in 3 Steps

### Step 1: Generate Your Keys
1. Open the application in your browser
2. You'll start on the "Generate Keys" tab
3. Select your desired key size (2048 bits is good for most uses)
4. Click "Generate Key Pair"
5. **Save your keys**:
   - Click "Copy" or "Download" for both Public and Private keys
   - **IMPORTANT**: Keep your private key secret and secure!

### Step 2: Sign a File
1. Click the "Sign File" tab (or press Alt+2)
2. Click "Choose a file..." and select the file you want to sign
3. Paste your private key in the text area (or upload it)
4. Click "Sign File"
5. Copy or download the generated signature
6. Share three things with your recipient:
   - The original file
   - The signature
   - Your public key

### Step 3: Verify a Signature
1. Click the "Verify Signature" tab (or press Alt+3)
2. Select the file to verify
3. Paste the signature (or upload the signature file)
4. Paste the public key (or upload the public key file)
5. Click "Verify Signature"
6. See the result:
   - ✅ Green = Valid (file is authentic)
   - ❌ Red = Invalid (file was tampered or wrong key)

## 💡 Pro Tips

### Security Best Practices
- **Never share your private key** - Only use it to sign files
- **Share your public key freely** - Others need it to verify your signatures
- **Backup your keys** - Store them in a secure location (encrypted USB, password manager)
- **Use strong key sizes** - 2048-bit minimum, 3072-bit or 4096-bit for sensitive data

### Keyboard Shortcuts
- `Alt+1` - Go to Generate Keys
- `Alt+2` - Go to Sign File
- `Alt+3` - Go to Verify Signature

### File Handling
- Maximum file size: 50MB
- Supports any file type
- Larger files take longer to process
- The signature is much smaller than the original file

### Understanding Signatures
- A digital signature proves:
  1. **Authenticity** - The file came from you
  2. **Integrity** - The file hasn't been modified
  3. **Non-repudiation** - You can't deny signing it

### Common Use Cases
1. **Software Distribution**: Sign executables to prove they're safe
2. **Document Verification**: Sign PDFs, contracts, agreements
3. **Code Signing**: Sign source code, scripts, configurations
4. **File Integrity**: Ensure files haven't been tampered during transfer
5. **Email Attachments**: Sign important email attachments

## ❓ Troubleshooting

### "Invalid private key format" error
- Make sure you copied the entire key including `-----BEGIN PRIVATE KEY-----` and `-----END PRIVATE KEY-----`
- Check for extra spaces or missing characters
- Try downloading the key as a file instead

### "Signature verification failed"
- Ensure you're using the same file that was signed
- Verify you have the correct public key (matching the private key used to sign)
- Check that the signature hasn't been modified

### File too large
- The limit is 50MB for performance and security
- Compress large files before signing
- Or sign a hash/checksum of the file instead

### Slow performance
- Large key sizes (4096-bit) take longer to generate
- Large files take longer to process
- Close other browser tabs to free up memory
- Use a modern browser (Chrome, Firefox, Edge)

## 🔐 How It Works

### Technical Overview
1. **Key Generation**: Creates a mathematically linked public/private key pair
2. **Signing Process**:
   - File is hashed using SHA-256
   - Hash is encrypted with your private key
   - Result is your signature
3. **Verification Process**:
   - File is hashed using SHA-256
   - Signature is decrypted with public key
   - If hashes match = Valid ✅
   - If hashes don't match = Invalid ❌

### Why This Is Secure
- **Private key stays private**: Only you can create valid signatures
- **Public key is safe to share**: Anyone can verify, nobody can forge
- **Hash function**: Even tiny file changes completely change the hash
- **RSA encryption**: Computationally infeasible to fake a signature

## 📚 Additional Resources

### Related Concepts
- **RSA**: Asymmetric encryption algorithm
- **SHA-256**: Secure hashing algorithm
- **PEM Format**: Privacy-Enhanced Mail format for keys
- **Digital Certificate**: Combines identity with public key
- **PKI**: Public Key Infrastructure

### Learn More
- Test the application with sample files
- Try different key sizes and compare
- Experiment with file modifications to see verification fail
- Read the full README.md for detailed technical information

---

## ✅ Quick Checklist

- [ ] Generate key pair
- [ ] Save both keys securely
- [ ] Sign a test file
- [ ] Download the signature
- [ ] Verify the signature (should be valid)
- [ ] Modify the file slightly
- [ ] Try to verify again (should fail)
- [ ] Try keyboard shortcuts

**Ready to use? Open `index.html` in your browser!**

🎉 You're now ready to sign and verify files securely!
