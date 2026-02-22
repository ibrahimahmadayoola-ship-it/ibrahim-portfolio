document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    let valid = true;

    if (name === "") {
        document.getElementById("nameError").innerText = "Name is required";
        valid = false;
    } else {
        document.getElementById("nameError").innerText = "";
    }

    if (email === "") {
        document.getElementById("emailError").innerText = "Email is required";
        valid = false;
    } else {
        document.getElementById("emailError").innerText = "";
    }

    if (message === "") {
        document.getElementById("messageError").innerText = "Message is required";
        valid = false;
    } else {
        document.getElementById("messageError").innerText = "";
    }

    if (valid) {
        alert("Message sent successfully!");
        document.getElementById("contactForm").reset();
    }
});