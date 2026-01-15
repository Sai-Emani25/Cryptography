// Global variables
let currentPublicKey = '';
let currentPrivateKey = '';
let currentSignature = '';

// Initialize particles
function createParticles() {
    const container = document.getElementById('particles');
    const particleCount = 30;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 20 + 's';
        particle.style.animationDuration = (15 + Math.random() * 10) + 's';
        container.appendChild(particle);
    }
}

// Toast notification
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast ${type}`;
    toast.classList.add('show');
    
    const duration = type === 'info' ? 2000 : 3000;
    setTimeout(() => {
        toast.classList.remove('show');
    }, duration);
}

// Tab switching
function initTabs() {
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabName = button.dataset.tab;
            
            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button and corresponding content
            button.classList.add('active');
            document.getElementById(`${tabName}-tab`).classList.add('active');
        });
    });
}

// Generate RSA key pair
async function generateKeys() {
    const keySize = parseInt(document.getElementById('keySize').value);
    const generateBtn = document.getElementById('generateKeysBtn');
    
    // Show loading state
    generateBtn.classList.add('loading');
    generateBtn.disabled = true;
    
    // Show progress message
    const statusMsg = keySize >= 4096 ? 'Generating 4096-bit keys may take a moment...' : 'Generating keys...';
    showToast(statusMsg, 'info');
    
    try {
        // Use JSEncrypt library for RSA key generation
        const crypt = new JSEncrypt({ default_key_size: keySize });
        
        // Generate keys (this may take a moment for larger key sizes)
        await new Promise(resolve => setTimeout(resolve, keySize >= 4096 ? 500 : 100)); // Longer delay for large keys
        
        const privateKey = crypt.getPrivateKey();
        const publicKey = crypt.getPublicKey();
        
        // Store keys globally
        currentPrivateKey = privateKey;
        currentPublicKey = publicKey;
        
        // Display keys
        document.getElementById('publicKeyDisplay').textContent = publicKey;
        document.getElementById('privateKeyDisplay').textContent = privateKey;
        document.getElementById('keysDisplay').style.display = 'block';
        
        // Scroll to keys
        document.getElementById('keysDisplay').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        
        showToast('✅ RSA key pair generated successfully!', 'success');
    } catch (error) {
        showToast('❌ Error generating keys: ' + error.message, 'error');
    } finally {
        generateBtn.classList.remove('loading');
        generateBtn.disabled = false;
    }
}

// Copy to clipboard
function copyToClipboard(text, type) {
    navigator.clipboard.writeText(text).then(() => {
        showToast(`📋 ${type} copied to clipboard!`, 'success');
    }).catch(err => {
        showToast('❌ Failed to copy to clipboard', 'error');
    });
}

// Download file
function downloadFile(content, filename) {
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(`💾 ${filename} downloaded!`, 'success');
}

// Initialize copy and download buttons
function initCopyDownloadButtons() {
    // Copy buttons
    document.querySelectorAll('.copy-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const type = btn.dataset.copy;
            let text = '';
            let label = '';
            
            switch(type) {
                case 'publicKey':
                    text = currentPublicKey;
                    label = 'Public Key';
                    break;
                case 'privateKey':
                    text = currentPrivateKey;
                    label = 'Private Key';
                    break;
                case 'signature':
                    text = currentSignature;
                    label = 'Signature';
                    break;
            }
            
            copyToClipboard(text, label);
        });
    });
    
    // Download buttons
    document.querySelectorAll('.download-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const type = btn.dataset.download;
            let content = '';
            let filename = '';
            
            switch(type) {
                case 'publicKey':
                    content = currentPublicKey;
                    filename = 'public_key.pem';
                    break;
                case 'privateKey':
                    content = currentPrivateKey;
                    filename = 'private_key.pem';
                    break;
                case 'signature':
                    content = currentSignature;
                    filename = 'signature.sig';
                    break;
            }
            
            downloadFile(content, filename);
        });
    });
}

// File input handlers
function initFileInputs() {
    // Sign file input
    const signFileInput = document.getElementById('signFile');
    const signFileName = document.getElementById('signFileName');
    
    signFileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            signFileName.textContent = e.target.files[0].name;
        }
    });
    
    // Verify file input
    const verifyFileInput = document.getElementById('verifyFile');
    const verifyFileName = document.getElementById('verifyFileName');
    
    verifyFileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            verifyFileName.textContent = e.target.files[0].name;
        }
    });
    
    // Upload private key
    const uploadPrivateKeyBtn = document.getElementById('uploadPrivateKeyBtn');
    const uploadPrivateKeyInput = document.getElementById('uploadPrivateKey');
    
    uploadPrivateKeyBtn.addEventListener('click', () => {
        uploadPrivateKeyInput.click();
    });
    
    uploadPrivateKeyInput.addEventListener('change', async (e) => {
        if (e.target.files.length > 0) {
            const file = e.target.files[0];
            const text = await file.text();
            document.getElementById('signPrivateKey').value = text;
            showToast('🔑 Private key loaded!', 'success');
        }
    });
    
    // Upload public key
    const uploadPublicKeyBtn = document.getElementById('uploadPublicKeyBtn');
    const uploadPublicKeyInput = document.getElementById('uploadPublicKey');
    
    uploadPublicKeyBtn.addEventListener('click', () => {
        uploadPublicKeyInput.click();
    });
    
    uploadPublicKeyInput.addEventListener('change', async (e) => {
        if (e.target.files.length > 0) {
            const file = e.target.files[0];
            const text = await file.text();
            document.getElementById('verifyPublicKey').value = text;
            showToast('🔑 Public key loaded!', 'success');
        }
    });
    
    // Upload signature
    const uploadSignatureBtn = document.getElementById('uploadSignatureBtn');
    const uploadSignatureInput = document.getElementById('uploadSignature');
    
    uploadSignatureBtn.addEventListener('click', () => {
        uploadSignatureInput.click();
    });
    
    uploadSignatureInput.addEventListener('change', async (e) => {
        if (e.target.files.length > 0) {
            const file = e.target.files[0];
            const text = await file.text();
            document.getElementById('verifySignature').value = text;
            showToast('✍️ Signature loaded!', 'success');
        }
    });
}

// Read file as ArrayBuffer
function readFileAsArrayBuffer(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target.result);
        reader.onerror = () => reject(new Error('Failed to read file. Please try again.'));
        reader.readAsArrayBuffer(file);
    });
}

// Convert ArrayBuffer to hex string
function arrayBufferToHex(buffer) {
    return Array.from(new Uint8Array(buffer))
        .map(b => b.toString(16).padStart(2, '0'))
        .join('');
}

// SHA-256 hash function
async function sha256(data) {
    const buffer = await crypto.subtle.digest('SHA-256', data);
    return arrayBufferToHex(buffer);
}

// Format file size
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

// Sign file
async function signFile() {
    const fileInput = document.getElementById('signFile');
    const privateKeyInput = document.getElementById('signPrivateKey');
    const signBtn = document.getElementById('signFileBtn');
    
    // Validation
    if (fileInput.files.length === 0) {
        showToast('❌ Please select a file to sign', 'error');
        return;
    }
    
    const privateKey = privateKeyInput.value.trim();
    if (!privateKey) {
        showToast('❌ Please provide a private key', 'error');
        return;
    }
    
    // Validate private key format
    if (!privateKey.includes('BEGIN') || !privateKey.includes('PRIVATE KEY')) {
        showToast('❌ Invalid private key format. Please provide a valid PEM-formatted private key.', 'error');
        return;
    }
    
    // Show loading state
    signBtn.classList.add('loading');
    signBtn.disabled = true;
    
    try {
        const file = fileInput.files[0];
        
        // Check file size (limit to 50MB)
        const maxSize = 50 * 1024 * 1024; // 50MB
        if (file.size > maxSize) {
            showToast('❌ File size exceeds 50MB limit', 'error');
            signBtn.classList.remove('loading');
            signBtn.disabled = false;
            return;
        }
        
        // Read file content
        const fileData = await readFileAsArrayBuffer(file);
        
        // Calculate hash of file
        const hash = await sha256(fileData);
        
        // Sign the hash using RSA
        const crypt = new JSEncrypt();
        try {
            crypt.setPrivateKey(privateKey);
        } catch (keyError) {
            throw new Error('Invalid private key format. Please ensure you are using a valid RSA private key.');
        }
        
        const signature = crypt.sign(hash, sha256, 'sha256');
        
        if (!signature) {
            throw new Error('Failed to generate signature. Please ensure your private key is valid and matches the expected format.');
        }
        
        // Store signature
        currentSignature = signature;
        
        // Display signature
        document.getElementById('signedFileName').textContent = file.name;
        document.getElementById('signedFileSize').textContent = formatFileSize(file.size);
        document.getElementById('signedTimestamp').textContent = new Date().toLocaleString();
        document.getElementById('signatureText').textContent = signature;
        document.getElementById('signatureDisplay').style.display = 'block';
        
        // Scroll to signature
        setTimeout(() => {
            document.getElementById('signatureDisplay').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 100);
        
        showToast('✅ File signed successfully!', 'success');
    } catch (error) {
        showToast('❌ Error signing file: ' + error.message, 'error');
    } finally {
        signBtn.classList.remove('loading');
        signBtn.disabled = false;
    }
}

// Verify signature
async function verifySignature() {
    const fileInput = document.getElementById('verifyFile');
    const signatureInput = document.getElementById('verifySignature');
    const publicKeyInput = document.getElementById('verifyPublicKey');
    const verifyBtn = document.getElementById('verifyBtn');
    
    // Validation
    if (fileInput.files.length === 0) {
        showToast('❌ Please select a file to verify', 'error');
        return;
    }
    
    const signature = signatureInput.value.trim();
    if (!signature) {
        showToast('❌ Please provide a signature', 'error');
        return;
    }
    
    const publicKey = publicKeyInput.value.trim();
    if (!publicKey) {
        showToast('❌ Please provide a public key', 'error');
        return;
    }
    
    // Validate public key format
    if (!publicKey.includes('BEGIN') || !publicKey.includes('PUBLIC KEY')) {
        showToast('❌ Invalid public key format. Please provide a valid PEM-formatted public key.', 'error');
        return;
    }
    
    // Show loading state
    verifyBtn.classList.add('loading');
    verifyBtn.disabled = true;
    
    try {
        const file = fileInput.files[0];
        
        // Check file size (limit to 50MB)
        const maxSize = 50 * 1024 * 1024; // 50MB
        if (file.size > maxSize) {
            showToast('❌ File size exceeds 50MB limit', 'error');
            verifyBtn.classList.remove('loading');
            verifyBtn.disabled = false;
            return;
        }
        
        // Read file content
        const fileData = await readFileAsArrayBuffer(file);
        
        // Calculate hash of file
        const hash = await sha256(fileData);
        
        // Verify the signature using RSA
        const crypt = new JSEncrypt();
        try {
            crypt.setPublicKey(publicKey);
        } catch (keyError) {
            throw new Error('Invalid public key format. Please ensure you are using a valid RSA public key.');
        }
        
        const isValid = crypt.verify(hash, signature, sha256);
        
        // Display result
        const resultDiv = document.getElementById('verificationResult');
        const titleElement = document.getElementById('verificationTitle');
        const messageElement = document.getElementById('verificationMessage');
        const detailsElement = document.getElementById('verificationDetails');
        
        resultDiv.style.display = 'block';
        
        if (isValid) {
            resultDiv.className = 'card verification-success';
            titleElement.textContent = '✅ Signature Valid';
            messageElement.textContent = 'The signature is authentic and the file has not been tampered with.';
            detailsElement.innerHTML = `
                <p><strong>File Name:</strong> ${file.name}</p>
                <p><strong>File Size:</strong> ${formatFileSize(file.size)}</p>
                <p><strong>Verification Time:</strong> ${new Date().toLocaleString()}</p>
                <p><strong>Status:</strong> <span style="color: var(--success-color);">✓ Verified</span></p>
            `;
            showToast('✅ Signature verified successfully!', 'success');
        } else {
            resultDiv.className = 'card verification-failure';
            titleElement.textContent = '❌ Signature Invalid';
            messageElement.textContent = 'The signature could not be verified. The file may have been tampered with or the wrong public key was used.';
            detailsElement.innerHTML = `
                <p><strong>File Name:</strong> ${file.name}</p>
                <p><strong>File Size:</strong> ${formatFileSize(file.size)}</p>
                <p><strong>Verification Time:</strong> ${new Date().toLocaleString()}</p>
                <p><strong>Status:</strong> <span style="color: var(--danger-color);">✗ Failed</span></p>
            `;
            showToast('❌ Signature verification failed!', 'error');
        }
        
        // Scroll to result
        resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        
    } catch (error) {
        showToast('❌ Error verifying signature: ' + error.message, 'error');
    } finally {
        verifyBtn.classList.remove('loading');
        verifyBtn.disabled = false;
    }
}

// Initialize event listeners
function initEventListeners() {
    document.getElementById('generateKeysBtn').addEventListener('click', generateKeys);
    document.getElementById('signFileBtn').addEventListener('click', signFile);
    document.getElementById('verifyBtn').addEventListener('click', verifySignature);
    
    // Add keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // Alt+1 for Generate Keys tab
        if (e.altKey && e.key === '1') {
            e.preventDefault();
            document.querySelector('[data-tab="generate"]').click();
        }
        // Alt+2 for Sign File tab
        if (e.altKey && e.key === '2') {
            e.preventDefault();
            document.querySelector('[data-tab="sign"]').click();
        }
        // Alt+3 for Verify tab
        if (e.altKey && e.key === '3') {
            e.preventDefault();
            document.querySelector('[data-tab="verify"]').click();
        }
    });
}

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    createParticles();
    initTabs();
    initCopyDownloadButtons();
    initFileInputs();
    initEventListeners();
});
