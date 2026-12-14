const facts = [
    "I enjoy web development.",
    "I am studying Information Technology.",
    "I like learning JavaScript.",
    "I enjoy working with spreadsheets and databases."
];

const factButton = document.getElementById("factButton");

if (factButton) {
    factButton.addEventListener("click", function() {
        const randomFact =
            facts[Math.floor(Math.random() * facts.length)];

        document.getElementById("fact").textContent =
            randomFact;
    });
}

document.getElementById("contactForm").addEventListener("submit", function(event) {

    event.preventDefault();

    document.getElementById("nameError").textContent = "";
    document.getElementById("emailError").textContent = "";
    document.getElementById("radioError").textContent = "";
    document.getElementById("messageError").textContent = "";

    let valid = true;

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const userMessage = document.getElementById("userMessage").value.trim();

    const radioSelected =
        document.querySelector('input[name="contactReason"]:checked');

    if (name === "") {
        document.getElementById("nameError").textContent =
            "Please enter your name.";
        valid = false;
    }

    if (email === "") {
        document.getElementById("emailError").textContent =
            "Please enter your email.";
        valid = false;
    } else if (!email.includes("@") || !email.includes(".")) {
        document.getElementById("emailError").textContent =
            "Please enter a valid email address.";
        valid = false;
    }

    if (!radioSelected) {
        document.getElementById("radioError").textContent =
            "Please select a reason for contact.";
        valid = false;
    }

    if (userMessage === "") {
        document.getElementById("messageError").textContent =
            "Please enter a message.";
        valid = false;
    }

    if (valid) {
        document.getElementById("message").textContent =
            "Form submitted successfully!";
        document.getElementById("message").style.color = "green";
    }
});