document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault(); 
    
    alert("Message Sent!");

    // Optionally, clear the form fields after submission
    document.getElementById("contactForm").reset();
});
