// Global variables
let currentPublicKey = '';
let currentPrivateKey = '';
let currentSignature = '';

// Toast notification
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast ${type}`;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 2500);
}

// Tab switching
function initTabs() {
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabName = button.dataset.tab;

            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            button.classList.add('active');
            document.getElementById(`${tabName}-tab`).classList.add('active');
        });
    });
}

// Generate RSA key pair
async function generateKeys() {
    const keySize = parseInt(document.getElementById('keySize').value);
    const generateBtn = document.getElementById('generateKeysBtn');

    generateBtn.classList.add('loading');
    generateBtn.disabled = true;

    try {
        const crypt = new JSEncrypt({ default_key_size: keySize });
        await new Promise(resolve => setTimeout(resolve, 100));

        const privateKey = crypt.getPrivateKey();
        const publicKey = crypt.getPublicKey();

        currentPrivateKey = privateKey;
        currentPublicKey = publicKey;

        document.getElementById('publicKeyDisplay').textContent = publicKey;
        document.getElementById('privateKeyDisplay').textContent = privateKey;
        document.getElementById('keysDisplay').style.display = 'block';

        // Save to storage
        chrome.storage.local.set({
            publicKey: publicKey,
            privateKey: privateKey
        });

        showToast('✅ Keys generated!', 'success');
    } catch (error) {
        showToast('❌ Error: ' + error.message, 'error');
    } finally {
        generateBtn.classList.remove('loading');
        generateBtn.disabled = false;
    }
}

// Copy to clipboard
function copyToClipboard(text, type) {
    navigator.clipboard.writeText(text).then(() => {
        showToast(`📋 ${type} copied!`, 'success');
    }).catch(err => {
        showToast('❌ Copy failed', 'error');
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
    showToast(`💾 Downloaded!`, 'success');
}

// Initialize copy and download buttons
function initCopyDownloadButtons() {
    document.querySelectorAll('.copy-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const type = btn.dataset.copy;
            let text = '';
            let label = '';

            switch (type) {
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

    document.querySelectorAll('.download-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const type = btn.dataset.download;
            let content = '';
            let filename = '';

            switch (type) {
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
    const signFileInput = document.getElementById('signFile');
    const signFileName = document.getElementById('signFileName');

    signFileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            signFileName.textContent = e.target.files[0].name;
        }
    });

    const verifyFileInput = document.getElementById('verifyFile');
    const verifyFileName = document.getElementById('verifyFileName');

    verifyFileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            verifyFileName.textContent = e.target.files[0].name;
        }
    });
}

// Read file as ArrayBuffer
function readFileAsArrayBuffer(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target.result);
        reader.onerror = reject;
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

// Sign file
async function signFile() {
    const fileInput = document.getElementById('signFile');
    const privateKeyInput = document.getElementById('signPrivateKey');
    const signBtn = document.getElementById('signFileBtn');

    if (fileInput.files.length === 0) {
        showToast('❌ Select a file', 'error');
        return;
    }

    if (!privateKeyInput.value.trim()) {
        showToast('❌ Enter private key', 'error');
        return;
    }

    signBtn.classList.add('loading');
    signBtn.disabled = true;

    try {
        const file = fileInput.files[0];
        const privateKey = privateKeyInput.value.trim();

        const fileData = await readFileAsArrayBuffer(file);
        const hash = await sha256(fileData);

        const crypt = new JSEncrypt();
        crypt.setPrivateKey(privateKey);
        const signature = crypt.sign(hash, sha256, 'sha256');

        if (!signature) {
            throw new Error('Signing failed. Check your private key.');
        }

        currentSignature = signature;

        document.getElementById('signedFileName').textContent = file.name;
        document.getElementById('signatureText').textContent = signature;
        document.getElementById('signatureDisplay').style.display = 'block';

        showToast('✅ File signed!', 'success');
    } catch (error) {
        showToast('❌ Error: ' + error.message, 'error');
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

    if (fileInput.files.length === 0) {
        showToast('❌ Select a file', 'error');
        return;
    }

    if (!signatureInput.value.trim()) {
        showToast('❌ Enter signature', 'error');
        return;
    }

    if (!publicKeyInput.value.trim()) {
        showToast('❌ Enter public key', 'error');
        return;
    }

    verifyBtn.classList.add('loading');
    verifyBtn.disabled = true;

    try {
        const file = fileInput.files[0];
        const signature = signatureInput.value.trim();
        const publicKey = publicKeyInput.value.trim();

        const fileData = await readFileAsArrayBuffer(file);
        const hash = await sha256(fileData);

        const crypt = new JSEncrypt();
        crypt.setPublicKey(publicKey);
        const isValid = crypt.verify(hash, signature, sha256);

        const resultDiv = document.getElementById('verificationResult');
        const titleElement = document.getElementById('verificationTitle');
        const detailsElement = document.getElementById('verificationDetails');

        resultDiv.style.display = 'block';

        if (isValid) {
            resultDiv.className = 'card verification-success';
            titleElement.textContent = '✅ Valid';
            detailsElement.innerHTML = `
                <p><strong>File:</strong> ${file.name}</p>
                <p><strong>Status:</strong> <span style="color: var(--success-color);">✓ Verified</span></p>
            `;
            showToast('✅ Signature valid!', 'success');
        } else {
            resultDiv.className = 'card verification-failure';
            titleElement.textContent = '❌ Invalid';
            detailsElement.innerHTML = `
                <p><strong>File:</strong> ${file.name}</p>
                <p><strong>Status:</strong> <span style="color: var(--danger-color);">✗ Failed</span></p>
            `;
            showToast('❌ Signature invalid!', 'error');
        }

    } catch (error) {
        showToast('❌ Error: ' + error.message, 'error');
    } finally {
        verifyBtn.classList.remove('loading');
        verifyBtn.disabled = false;
    }
}

// Load saved keys on startup
async function loadSavedKeys() {
    try {
        const result = await chrome.storage.local.get(['publicKey', 'privateKey']);
        if (result.publicKey && result.privateKey) {
            currentPublicKey = result.publicKey;
            currentPrivateKey = result.privateKey;
            document.getElementById('signPrivateKey').value = result.privateKey;
            document.getElementById('verifyPublicKey').value = result.publicKey;
        }
    } catch (error) {
        console.error('Error loading saved keys:', error);
    }
}

// Initialize event listeners
function initEventListeners() {
    document.getElementById('generateKeysBtn').addEventListener('click', generateKeys);
    document.getElementById('signFileBtn').addEventListener('click', signFile);
    document.getElementById('verifyBtn').addEventListener('click', verifySignature);
}

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    initTabs();
    initCopyDownloadButtons();
    initFileInputs();
    initEventListeners();
    loadSavedKeys();
});
