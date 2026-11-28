const internshipContainer = document.getElementById("internshipContainer");
const searchInput = document.getElementById("searchInput");
const domainFilter = document.getElementById("domainFilter");
const emptyMessage = document.getElementById("emptyMessage");
const errorMessage = document.getElementById("errorMessage");
const resultCount = document.getElementById("resultCount");

let internships = [];

async function loadInternships() {
    try {
        errorMessage.hidden = true;

        const response = await fetch("internships.json");

        if (!response.ok) {
            throw new Error("Unable to load internship data");
        }

        const data = await response.json();

        if (!Array.isArray(data.internships)) {
            throw new Error("Invalid internship data");
        }

        internships = data.internships;

        updateStatistics();
        loadDomains();
        displayInternships(internships);

    } catch (error) {
        internshipContainer.replaceChildren();
        resultCount.textContent = "";
        emptyMessage.hidden = true;
        errorMessage.hidden = false;
    }
}
function updateStatistics() {
    document.getElementById("totalInternships").textContent =
        internships.length;

    document.getElementById("totalDomains").textContent =
        new Set(internships.map(item => item.domain)).size;

    document.getElementById("totalOpenings").textContent =
        internships.reduce((total, item) => total + item.openings, 0);
}
function loadDomains() {
    const domains = [...new Set(
        internships.map(internship => internship.domain)
    )].sort();

    domainFilter.replaceChildren();

    const defaultOption = document.createElement("option");
    defaultOption.value = "";
    defaultOption.textContent = "All Domains";
    domainFilter.appendChild(defaultOption);

    domains.forEach(domain => {
        const option = document.createElement("option");
        option.value = domain;
        option.textContent = domain;
        domainFilter.appendChild(option);
    });
}

function displayInternships(records) {
    internshipContainer.replaceChildren();

    emptyMessage.hidden = records.length !== 0;

    resultCount.textContent =
        `${records.length} internship${records.length !== 1 ? "s" : ""} found`;

    records.forEach(internship => {

        const card = document.createElement("article");
        card.className = "internship-card";

        const title = document.createElement("h3");
        title.textContent = internship.title;

        const domain = document.createElement("span");
        domain.className = "domain-badge";
        domain.textContent = internship.domain;

        const details = document.createElement("div");
        details.className = "internship-details";

        const mode = document.createElement("p");
        mode.textContent = `📍 ${internship.mode}`;

        const location = document.createElement("p");
        location.textContent = `🌍 ${internship.location}`;

        const openings = document.createElement("p");
        openings.textContent = `👥 ${internship.openings} Openings`;

        const skillsTitle = document.createElement("h4");
        skillsTitle.textContent = "Required Skills";

        const skills = document.createElement("div");
        skills.className = "skills-list";

        internship.skills.forEach(skill => {
            const skillTag = document.createElement("span");
            skillTag.className = "skill-tag";
            skillTag.textContent = skill;
            skills.appendChild(skillTag);
        });

        details.append(mode, location, openings);
        const applyButton = document.createElement("button");
        applyButton.className = "apply-button";
        applyButton.textContent = "Apply Now";
        applyButton.type = "button";

        applyButton.addEventListener("click", () => {
            alert(`You selected: ${internship.title}`);
         });

        card.append(title, domain, details, skillsTitle, skills, applyButton);
        internshipContainer.appendChild(card);
    });
}

function filterInternships() {
    const searchValue = searchInput.value.toLowerCase().trim();
    const selectedDomain = domainFilter.value;

    const filteredRecords = internships.filter(internship => {

        const searchableText = [
            internship.title,
            internship.domain,
            internship.mode,
            internship.location,
            ...internship.skills
        ].join(" ").toLowerCase();

        const matchesSearch = searchableText.includes(searchValue);

        const matchesDomain =
            selectedDomain === "" ||
            internship.domain === selectedDomain;

        return matchesSearch && matchesDomain;
    });

    displayInternships(filteredRecords);
}

searchInput.addEventListener("input", filterInternships);
domainFilter.addEventListener("change", filterInternships);

loadInternships();