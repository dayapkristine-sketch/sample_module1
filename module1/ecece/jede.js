function nextStep(step) {
    // Basic Validation for fields (can be expanded)
    if (step === 2) {
        if (!document.getElementById('email').value) {
            alert("Email is required."); return;
        }
    }

    // Populate Review data before showing Step 4
    if (step === 4) {
        document.getElementById('rev-name').innerText = document.getElementById('fname').value + " " + document.getElementById('lname').value;
        document.getElementById('rev-email').innerText = document.getElementById('email').value;
        document.getElementById('rev-purok').innerText = document.getElementById('purok').value;
        document.getElementById('rev-gender').innerText = document.getElementById('gender').value;
        document.getElementById('rev-status').innerText = document.getElementById('civilStatus').value;
        document.getElementById('rev-contact').innerText = document.getElementById('contact').value;
        document.getElementById('rev-address').innerText = document.getElementById('address').value;
        const initials = document.getElementById('fname').value[0] + document.getElementById('lname').value[0];
        document.getElementById('rev-avatar').innerText = initials.toUpperCase();
    }

    // Toggle Cards
    document.querySelectorAll('.card').forEach(c => c.classList.remove('active'));
    document.getElementById('card' + step).classList.add('active');

    updateStepper(step);
}

function updateStepper(step) {
    for (let i = 1; i <= 4; i++) {
        const node = document.getElementById('step-node-' + i);
        node.classList.remove('active', 'completed');
        if (i < step) {
            node.classList.add('completed');
        } else if (i === step) {
            node.classList.add('active');
        }
    }
}

function handleFileUpload(input, boxId) {
    const box = document.getElementById(boxId);
    if (input.files && input.files[0]) {
        box.classList.add('uploaded');
        box.querySelector('p').innerText = "File: " + input.files[0].name;
    }
}

function submitRegistration() {
    if (!document.getElementById('certify').checked) {
        alert("Please certify the information."); return;
    }
    document.getElementById('stepper').style.display = 'none';
    document.querySelectorAll('.card').forEach(c => c.classList.remove('active'));
    document.getElementById('successCard').classList.add('active');
}

function handleBackHeader() {
    const activeId = document.querySelector('.card.active').id;
    if (activeId === 'card1') window.location.href = 'login.html';
    else nextStep(parseInt(activeId.replace('card', '')) - 1);
}