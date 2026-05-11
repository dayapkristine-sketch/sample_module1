document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Dashboard Data (Module 1.20 Analytics)
    const stats = {
        totalResidents: 1248,
        pendingVerifications: 12,
        documentsIssued: 3892
    };

    const totalResEl = document.getElementById('total-residents');
    const pendingCountEl = document.getElementById('pending-count');
    
    if (totalResEl) totalResEl.innerText = stats.totalResidents.toLocaleString();
    if (pendingCountEl) pendingCountEl.innerText = stats.pendingVerifications;

    // 2. Real-time Clock for the Topbar
    const updateClock = () => {
        const now = new Date();
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        const dateEl = document.getElementById('current-date');
        if (dateEl) dateEl.innerText = now.toLocaleDateString('en-US', options);
    };
    updateClock();

    // 3. Resident Verification Logic (Module 1.15 & 1.16)
    window.updateStatus = (btn, status) => {
        const row = btn.closest('tr');
        const residentName = row.cells[0].innerText;

        if (confirm(`Are you sure you want to ${status} ${residentName}?`)) {
            console.log(`Action: ${status} | Target: ${residentName}`);
            alert(`Resident ${residentName} has been ${status}. Notification sent via Module 1.11.`);
            
            row.style.transition = '0.5s';
            row.style.opacity = '0';
            setTimeout(() => {
                row.remove();
                stats.pendingVerifications--;
                if (pendingCountEl) pendingCountEl.innerText = stats.pendingVerifications;
            }, 500);
        }
    };

    // 4. Document Viewer
    window.viewDocs = (name) => {
        alert(`Opening Document Vault for ${name}...\n\nSearching for: Valid ID, Proof of Residency.`);
        // To make this even better, show the docModal if you have one:
        const docModal = document.getElementById('docModal');
        if(docModal) {
            document.getElementById('targetName').innerText = name;
            docModal.style.display = 'block';
        }
    };

    // 5. Bulk Notification Modal Logic
    const modal = document.getElementById('modal');
    window.openBroadcastModal = () => { if (modal) modal.style.display = 'block'; };
    window.closeModal = () => { if (modal) modal.style.display = 'none'; };

    window.sendBlast = () => {
        const messageArea = document.querySelector('textarea');
        if (!messageArea.value) {
            alert("Please enter a message to broadcast.");
            return;
        }
        alert("Broadcast successful!");
        closeModal();
        messageArea.value = ''; 
    };

    // 6. Navigation Active State Toggle & Section Switching
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');

            // Extract the target section name from the link's text or a data-attribute
            const sectionName = this.innerText.trim().toLowerCase();
            showSection(sectionName);
        });
    });

    // 7. LOGOUT FUNCTIONALITY
    const logoutBtn = document.querySelector('.logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (confirm("Are you sure you want to logout from the Admin Portal?")) {
                localStorage.removeItem('userRole'); 
                window.location.href = 'login.html';
            }
        });
    }

    // 8. SECTION SWITCHING LOGIC (The "Crucial" Part)
    function showSection(sectionId) {
        const dashboard = document.querySelector('.stats-grid');
        const residentPanel = document.getElementById('resident-section');
        const mainTitle = document.querySelector('.topbar-title h2');

        // Hide everything first
        if(dashboard) dashboard.style.display = 'none';
        if(residentPanel) residentPanel.style.display = 'none';

        // Show based on selection
        if (sectionId === 'dashboard') {
            if(dashboard) dashboard.style.display = 'grid';
            if(residentPanel) residentPanel.style.display = 'block'; // Dashboard usually shows the table too
            mainTitle.innerText = "Module 1: Integrated Management";
        } else if (sectionId === 'residents') {
            if(residentPanel) residentPanel.style.display = 'block';
            mainTitle.innerText = "Resident Records & Verification";
        } else {
            // For other modules (Calamity, Complaints, etc.)
            mainTitle.innerText = "Module: " + sectionId.charAt(0).toUpperCase() + sectionId.slice(1);
            alert("This module is ready for backend integration.");
        }
    }
    
    // Set default view on load
    showSection('dashboard');
});