const form = document.getElementById("contactForm");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const firstName = document.getElementById("firstname").value;
    const lastName = document.getElementById("lastname").value;
    const emailAddress = document.getElementById("emailaddress").value;
    const message = document.getElementById("message").value;
    const consent = document.getElementById("consent").checked;

    const queryTypeInput = document.querySelector('input[name="query"]:checked');
    const queryType = queryTypeInput ? queryTypeInput.value : null;

    console.log("First Name:", firstName);
    console.log("Last Name:", lastName);
    console.log("Email Address:", emailAddress);
    console.log("Message:", message);
    console.log("Consent:", consent);
    console.log("Query Type:", queryType);

    alert("Form submitted successfully!");
});