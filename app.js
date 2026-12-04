// Get the enquiry buttons and forms from the HTML
const organisationButton = document.getElementById("organisationButton");
const individualButton = document.getElementById("individualButton");

const organisationForm = document.getElementById("organisationForm");
const individualForm = document.getElementById("individualForm");

const formMessage = document.getElementById("formMessage");


// Display the selected enquiry form
function showForm(type) {

    // Hide both forms first
    organisationForm.classList.remove("active");
    individualForm.classList.remove("active");

    // Remove active styling from both buttons
    organisationButton.classList.remove("active");
    individualButton.classList.remove("active");

    // Display the selected form
    if (type === "organisation") {
        organisationForm.classList.add("active");
        organisationButton.classList.add("active");
    }

    if (type === "individual") {
        individualForm.classList.add("active");
        individualButton.classList.add("active");
    }

    // Clear any previous message
    formMessage.textContent = "";
}


// Handle organisation button
organisationButton.addEventListener("click", function () {
    showForm("organisation");
});


// Handle individual button
individualButton.addEventListener("click", function () {
    showForm("individual");
});


// Check whether the visitor came from another page
const urlParameters = new URLSearchParams(window.location.search);
const enquiryType = urlParameters.get("type");

// Automatically display the relevant form if specified in the URL
if (enquiryType === "organisation") {
    showForm("organisation");
}

if (enquiryType === "individual") {
    showForm("individual");
}


// Temporary form submission handling
function handleFormSubmission(event) {

    event.preventDefault();

    formMessage.textContent =
        "The enquiry form is not connected yet. Please contact us directly while we complete this feature.";
}


// Listen for form submissions
organisationForm.addEventListener("submit", handleFormSubmission);
individualForm.addEventListener("submit", handleFormSubmission);