const contactForm = document.querySelector('#contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = {
            name: document.querySelector('#name').value,
            email: document.querySelector('#email').value,
            subject: document.querySelector('#subject').value,
            message: document.querySelector('#message').value
        };

        try {
            // Yeh line backend (Port 5000) se baat karegi
            const response = await fetch('http://localhost:5000/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            const result = await response.json();
            if (result.success) {
                alert("Mubarak ho! Data MongoDB mein chala gaya.");
                contactForm.reset();
            }
        } catch (error) {
            console.error("Error:", error);
            alert("Backend off hai bhai!");
        }
    });
}