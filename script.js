
const API_URL = "http://localhost:5000/api/internships";
const APPLICATION_API_URL = "http://localhost:5000/api/applications";

const internshipContainer = document.getElementById("internshipContainer");
const searchInput = document.getElementById("searchInput");
const domainFilter = document.getElementById("domainFilter");
const emptyMessage = document.getElementById("emptyMessage");
const errorMessage = document.getElementById("errorMessage");
const loadingMessage = document.getElementById("loadingMessage");
const retryButton = document.getElementById("retryButton");
const resultCount = document.getElementById("resultCount");

let internships = [];

// Load internships from backend API

async function loadInternships() {
    loadingMessage.hidden = false;
    errorMessage.hidden = true;
    emptyMessage.hidden = true;

    internshipContainer.replaceChildren();

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to load internships");
        }

        const result = await response.json();

        if (!result.success || !Array.isArray(result.data)) {
            throw new Error("Invalid API response");
        }

        internships = result.data;

        updateStatistics();
        loadDomains();
        displayInternships(internships);

    } catch (error) {
        console.error("Internship loading error:", error);

        errorMessage.hidden = false;
        resultCount.textContent = "";

    } finally {
        loadingMessage.hidden = true;
    }
}

// Update dashboard statistics

function updateStatistics() {
    document.getElementById("totalInternships").textContent =
        internships.length;

    document.getElementById("totalDomains").textContent =
        new Set(internships.map(function (item) {
            return item.domain;
        })).size;

    document.getElementById("totalOpenings").textContent =
        internships.filter(function (item) {
            return item.applications_open === 1;
        }).length;
}

// Load domain filter options

function loadDomains() {
    const domains = [...new Set(
        internships.map(function (item) {
            return item.domain;
        })
    )].sort();

    domainFilter.replaceChildren();

    const defaultOption = document.createElement("option");

    defaultOption.value = "";
    defaultOption.textContent = "All Domains";

    domainFilter.appendChild(defaultOption);

    domains.forEach(function (domain) {
        const option = document.createElement("option");

        option.value = domain;
        option.textContent = domain;

        domainFilter.appendChild(option);
    });
}

// Display internship cards

function displayInternships(records) {
    internshipContainer.replaceChildren();

    emptyMessage.hidden = records.length !== 0;

    resultCount.textContent =
        records.length + " internship(s) found";

    records.forEach(function (item) {

        const card = document.createElement("article");
        card.className = "internship-card";

        const title = document.createElement("h3");
        title.textContent = item.title;

        const domain = document.createElement("span");
        domain.className = "domain-badge";
        domain.textContent = item.domain;

        const mode = document.createElement("p");
        mode.textContent = "📍 " + item.mode;

        const duration = document.createElement("p");
        duration.textContent = "⏳ " + item.duration_weeks + " Weeks";

        const status = document.createElement("p");

        status.textContent = item.applications_open === 1
            ? "Applications Open"
            : "Applications Closed";

        const button = document.createElement("button");

        button.className = "apply-button";

        button.textContent = item.applications_open === 1
            ? "Apply Now"
            : "Applications Closed";

        button.disabled = item.applications_open !== 1;

        button.addEventListener("click", function () {

            document.getElementById("applicationSection").hidden = false;

            document.getElementById("internshipId").value = item.id;

            document.getElementById("applicationSection")
                .scrollIntoView({ behavior: "smooth" });

        });

        card.append(
            title,
            domain,
            mode,
            duration,
            status,
            button
        );

        internshipContainer.appendChild(card);

    });
}

// Search and filter internships

function filterInternships() {

    const search = searchInput.value.toLowerCase().trim();
    const domain = domainFilter.value;

    const filtered = internships.filter(function (item) {

        const matchesSearch =
            item.title.toLowerCase().includes(search) ||
            item.domain.toLowerCase().includes(search) ||
            item.mode.toLowerCase().includes(search);

        const matchesDomain =
            domain === "" || item.domain === domain;

        return matchesSearch && matchesDomain;

    });

    displayInternships(filtered);
}

// Event listeners

searchInput.addEventListener("input", filterInternships);

domainFilter.addEventListener("change", filterInternships);

retryButton.addEventListener("click", loadInternships);

// Application submission

const applicationForm = document.getElementById("applicationForm");

applicationForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const message = document.getElementById("applicationMessage");

    const applicationData = {
        internship_id: document.getElementById("internshipId").value,
        applicant_name: document.getElementById("applicantName").value.trim(),
        applicant_email: document.getElementById("applicantEmail").value.trim()
    };

    message.textContent = "Submitting application...";
    message.style.color = "blue";

    try {

        const response = await fetch(APPLICATION_API_URL, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(applicationData)

        });

        const result = await response.json();

        if (response.ok) {

            message.textContent =
                "Application submitted successfully!";

            message.style.color = "green";

            applicationForm.reset();

        } else {

            message.textContent =
                result.message || "Unable to submit application.";

            message.style.color = "red";

        }

    } catch (error) {

        console.error("Application submission error:", error);

        message.textContent =
            "Unable to connect to the server. Please try again.";

        message.style.color = "red";

    }

});

// Start application

loadInternships();
