function nextStep(n) {
    window.scrollTo(0, 0);

    // Populate Trial Review Data
    if (n === 4) {
        const fn = document.getElementById('fname').value || "Juan";
        const ln = document.getElementById('lname').value || "Dela Cruz";
        document.getElementById('rev-name').innerText = fn + " " + ln;
        document.getElementById('rev-init').innerText = (fn[0] + (ln[0] || "D")).toUpperCase();
        document.getElementById('rev-email').innerText = document.getElementById('email').value || "juan@email.com";
        document.getElementById('rev-purok').innerText = document.getElementById('purok').value || "Purok 1";
        document.getElementById('rev-gender').innerText = document.getElementById('gender').value || "Male";
        document.getElementById('rev-status').innerText = document.getElementById('civilStatus').value || "Single";
        document.getElementById('rev-contact').innerText = document.getElementById('contact').value || "09171234567";
        document.getElementById('rev-address').innerText = document.getElementById('address').value || "123 Mabini St.";
    }

    document.querySelectorAll('.card').forEach(c => c.classList.remove('active'));
    document.getElementById('card' + n).classList.add('active');
    updateStepper(n);
}

function updateStepper(current) {
    for (let i = 1; i <= 4; i++) {
        const node = document.getElementById('step-node-' + i);
        node.classList.remove('active', 'completed');
        if (i < current) node.classList.add('completed');
        else if (i === current) node.classList.add('active');
    }
}
/**
 * Handles the visual changes when a file is selected
 * @param {HTMLInputElement} input - The file input element
 * @param {string} zoneId - The ID of the drop-zone to update
 */
function handleFileChange(input, zoneId) {
    const zone = document.getElementById(zoneId);
    if (!zone) return;

    const textDisplay = zone.querySelector('p');
    const iconDisplay = zone.querySelector('span');
    
    if (input.files && input.files[0]) {
        // 1. I-apply ang green styling (class sa CSS)
        zone.classList.add('is-uploaded');
        
        // 2. Ipakita ang filename sa user
        textDisplay.innerText = input.files[0].name;
        
        // 3. Usbon ang icon ngadto sa checkmark
        iconDisplay.innerText = "✓"; 
    } else {
        // Reset kung walay file
        zone.classList.remove('is-uploaded');
        textDisplay.innerText = "Click to upload or drag & drop";
        iconDisplay.innerText = "⇪";
    }
}

function submitFinal() {
    if (!document.getElementById('cert').checked) {
        alert("Please certify that information is correct.");
        return;
    }
    document.getElementById('stepper').style.display = 'none';
    document.querySelectorAll('.card').forEach(c => c.classList.remove('active'));
    document.getElementById('successCard').classList.add('active');
}

function handleBackHeader() {
    const active = document.querySelector('.card.active').id;
    const currentNum = parseInt(active.replace('card', ''));
    if (currentNum === 1) window.location.href = 'login.html';
    else nextStep(currentNum - 1);
}