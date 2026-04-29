document.addEventListener('DOMContentLoaded', () => {
    // Set current year
    document.getElementById('year').textContent = new Date().getFullYear();

    // Donate button toggle logic
    const donateBtn = document.getElementById('donate-btn');
    const ibanSection = document.getElementById('iban-section');
    const chevron = document.getElementById('donate-chevron');

    donateBtn.addEventListener('click', () => {
        ibanSection.classList.toggle('active');
        chevron.classList.toggle('rotate-180');
    });
});

// Copy IBAN logic
function copyIban(elementId) {
    const ibanText = document.getElementById(elementId).textContent.replace(/\s+/g, ''); // Remove spaces for raw IBAN
    
    // Copy to clipboard
    navigator.clipboard.writeText(ibanText).then(() => {
        showToast();
    }).catch(err => {
        console.error('Kopyalama işlemi başarısız: ', err);
        // Fallback for older browsers
        const textArea = document.createElement("textarea");
        textArea.value = ibanText;
        document.body.appendChild(textArea);
        textArea.select();
        try {
            document.execCommand('copy');
            showToast();
        } catch (err) {
            console.error('Fallback kopyalama başarısız: ', err);
        }
        document.body.removeChild(textArea);
    });
}

// Toast notification logic
let toastTimeout;
function showToast() {
    const toast = document.getElementById('toast');
    
    // Clear existing timeout if multiple clicks happen
    if (toastTimeout) {
        clearTimeout(toastTimeout);
    }
    
    toast.classList.add('show');
    
    // Hide after 3 seconds
    toastTimeout = setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}
