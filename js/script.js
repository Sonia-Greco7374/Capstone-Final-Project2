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

const form = document.getElementById("contactForm");
if (form) {
	form.addEventListener("submit", function(event) {
    	event.preventDefault();
    	const name =
        	document.getElementById("name").value.trim();
    	const email =
        	document.getElementById("email").value.trim();
    	const message =
        	document.getElementById("message");
    	if (name === "" || email === "") {
        	message.textContent =
          	"Please complete all fields.";
        	message.style.color = "red";
    	} else {
        	message.textContent =
          	"Form submitted successfully!";
        	message.style.color = "green";
    	}
	});
}

document.getElementById("contactForm").addEventListener("submit", function(event) {
	event.preventDefault();
	let name = document.getElementById("name").value;
	let email = document.getElementById("email").value;
	let selectedReason =
    	document.querySelector('input[name="contactReason"]:checked');
	let message = document.getElementById("message");
	if (
    	name === "" ||
    	email === "" ||
    	!selectedReason
	) {
    	message.textContent =
        	"Please complete all fields and select a reason for contact.";
    	message.style.color = "red";
	} else {
    	message.textContent =
        	"Form submitted successfully!";
    	message.style.color = "green";
	}
});
