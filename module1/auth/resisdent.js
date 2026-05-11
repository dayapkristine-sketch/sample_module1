document.addEventListener('DOMContentLoaded', () => {
    // 1. Dynamic User Greeting based on time
    const welcomeText = document.querySelector('.welcome-text p');
    const hour = new Date().getHours();
    if (hour < 12) welcomeText.innerText = "Good morning,";
    else if (hour < 18) welcomeText.innerText = "Good afternoon,";
    else welcomeText.innerText = "Good evening,";

    // 2. RSVP Logic (Module 4: Scheduling)
    const rsvpButtons = document.querySelectorAll('.btn-rsvp');
    rsvpButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            if (this.innerText === "RSVP") {
                this.innerText = "Attending";
                this.style.background = "#22C55E";
                this.style.color = "white";
                alert("RSVP Successful! This has been added to your personal schedule.");
            } else {
                this.innerText = "RSVP";
                this.style.background = "#F1F5F9";
                this.style.color = "#1E293B";
            }
        });
    });

    // 3. Quick Access Modal Triggers (Module 1.1)
    const qaCards = document.querySelectorAll('.qa-card');
    const modal = document.getElementById('modal');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');
    const closeBtn = document.querySelector('.modal-close');

    qaCards.forEach(card => {
        card.addEventListener('click', (e) => {
            e.preventDefault();
            const service = card.querySelector('span').innerText;
            modalTitle.innerText = service;
            
            // Custom body content based on module
            if(service === "Request Document") {
                modalBody.innerHTML = `
                    <form id="docForm">
                        <label>Document Type</label>
                        <select style="width:100%; padding:10px; margin:10px 0;">
                            <option>Barangay Clearance</option>
                            <option>Indigency Certificate</option>
                            <option>Residency Certificate</option>
                        </select>
                        <label>Purpose</label>
                        <textarea style="width:100%; padding:10px; margin:10px 0;" placeholder="e.g. Job Application"></textarea>
                        <button type="button" class="btn-rsvp" style="width:100%; background:var(--primary-red); color:white;" onclick="submitDocRequest()">Submit Request</button>
                    </form>
                `;
            } else {
                modalBody.innerHTML = `<p>The ${service} module is currently being updated for the May 28 demo.</p>`;
            }
            modal.style.display = 'block';
        });
    });

    closeBtn.onclick = () => modal.style.display = 'none';
    window.onclick = (event) => { if (event.target == modal) modal.style.display = 'none'; };
});

function submitDocRequest() {
    alert("Request Submitted! You can track the status in 'My Requests'.");
    document.getElementById('modal').style.display = 'none';
}