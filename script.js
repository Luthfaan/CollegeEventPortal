
const form = document.getElementById("registrationForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const regno = document.getElementById("regno").value;
    const selectedEvent = document.getElementById("event").value;

    const registration = {
        name: name,
        email: email,
        regno: regno,
        event: selectedEvent
    };

    let registrations =
        JSON.parse(localStorage.getItem("registrations")) || [];

    registrations.push(registration);

    localStorage.setItem(
        "registrations",
        JSON.stringify(registrations)
    );

    document.getElementById("message").textContent =
        "Registration successful! Welcome, " + name;

    form.reset();
});
