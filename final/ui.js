
// References the result display elements.
const resultsSection = document.getElementById('results');
const jobTitleDisplay = document.getElementById('jobTitleDisplay');
const hourlyPayDisplay = document.getElementById('hourlyPayDisplay');
const jobLocationDisplay = document.getElementById('jobLocationDisplay');
const workTypeDisplay = document.getElementById('workTypeDisplay');
const entryLevelDisplay = document.getElementById('entryLevelDisplay');
const decisionDisplay = document.getElementById('decisionDisplay');

const formatEntryLevelFriendly = (value) => {
    if (value === true) {
        return 'Yes';
    } else {
        return 'No';
    }
};

export const renderDecision = (decisionObj) => {
    jobTitleDisplay.textContent = `Job Title: ${decisionObj.jobTitle}`;
    hourlyPayDisplay.textContent = `Hourly Pay: $${decisionObj.hourlyPay}`;
    jobLocationDisplay.textContent = `Job Location: ${decisionObj.jobLocation}`;
    workTypeDisplay.textContent = `Work Type: ${decisionObj.workType}`;
    entryLevelDisplay.textContent = `Entry-Level Friendly: ${formatEntryLevelFriendly(decisionObj.entryLevelFriendly)}`;
    decisionDisplay.textContent = `Decision: ${decisionObj.decision}`;

    resultsSection.style.display = 'block';
};

// Hides the current job opportunity result.
export const hideDecision = () => {
    resultsSection.style.display = 'none';
};


// Step 5 - Phase 1: Arrow Functions
// I changed my two function expressions into arrow functions
// My thought process:
// I changed my two function expressions into arrow functions
// following Rio's instructions. I kept the same code inside
// both functions because they were already working in Step 4.

// Step 5 - Phase 2: Job Location
// My thought process:
// Since I added Job Location to my form and decision logic,
// I also need to display it with the other job information.
// I added a reference to jobLocationDisplay and updated
// renderDecision so I can see the location in my results.
// Displays the current job opportunity decision.

// Step 5 - Correction
// My thought process:
// Rio pointed out that displaying true or false is not
// very user-friendly. I used an if/else statement to
// display Yes when the checkbox is checked and No
// when it is not checked.