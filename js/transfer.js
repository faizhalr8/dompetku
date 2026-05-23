// ===== Transfer Page Logic =====

function fillContact(name, number) {
    document.getElementById('recipientName').value = name;
    document.getElementById('recipientNumber').value = number;
}

function toggleTransferFields() {
    const type = document.getElementById('transferType').value;
    const bankField = document.getElementById('bankField');
    bankField.style.display = type === 'bank' ? 'block' : 'none';
}

function formatAmount(input) {
    let value = input.value.replace(/[^0-9]/g, '');
    if (value) {
        value = parseInt(value).toLocaleString('id-ID');
        input.value = 'Rp ' + value;
        // Show summary
        document.getElementById('transferSummary').style.display = 'block';
        document.getElementById('summaryAmount').textContent = 'Rp ' + value;
        document.getElementById('summaryTotal').textContent = 'Rp ' + value;
    } else {
        input.value = '';
        document.getElementById('transferSummary').style.display = 'none';
    }
}

function handleTransfer(e) {
    e.preventDefault();
    const name = document.getElementById('recipientName').value;
    const amount = document.getElementById('transferAmount').value;
    if (!name) {
        document.getElementById('recipientName').value = 'Pengguna Duitku';
    }
    // Show PIN modal
    document.getElementById('pinModal').classList.add('active');
    // Focus first pin input
    setTimeout(() => {
        document.querySelector('.pin-input').focus();
    }, 300);
}

function closePinModal() {
    document.getElementById('pinModal').classList.remove('active');
}

function confirmTransfer() {
    const pins = document.querySelectorAll('.pin-input');
    let pinValue = '';
    pins.forEach(p => pinValue += p.value);

    if (pinValue.length < 6) {
        showToast('Masukkan 6 digit PIN', '⚠️');
        return;
    }

    // Close PIN modal, show success
    document.getElementById('pinModal').classList.remove('active');

    const name = document.getElementById('recipientName').value || 'Pengguna Duitku';
    const amount = document.getElementById('transferAmount').value;

    document.getElementById('successName').textContent = name;
    document.getElementById('successAmount').textContent = amount;

    setTimeout(() => {
        document.getElementById('successModal').classList.add('active');
    }, 300);
}

function resetTransfer() {
    document.getElementById('successModal').classList.remove('active');
    document.getElementById('transferForm').reset();
    document.getElementById('transferSummary').style.display = 'none';
    document.querySelectorAll('.pin-input').forEach(p => p.value = '');
}

// PIN input auto-focus next
document.addEventListener('DOMContentLoaded', () => {
    const pinInputs = document.querySelectorAll('.pin-input');
    pinInputs.forEach((input, index) => {
        input.addEventListener('input', (e) => {
            if (e.target.value && index < pinInputs.length - 1) {
                pinInputs[index + 1].focus();
            }
        });
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Backspace' && !e.target.value && index > 0) {
                pinInputs[index - 1].focus();
            }
        });
    });
});
