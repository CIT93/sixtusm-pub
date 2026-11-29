
// Step 5 - Phase 1: Arrow Functions
// My thought process:
// I changed my regular functions into arrow functions
// following Rio's instructions. I kept the same decision logic
// from Step 4 because it was already working.

// Step 5 - Phase 2: Job Location
// My thought process:
// In my Step 4 README, I planned to add Job Location because
// I wanted to consider the commute when applying for IT jobs.
// Adding the location to the form is not enough.
// I also need to use it in my decision-making logic.
// I decided to check the city when the job is on-site.
// For now, I am using Fresno as my nearby location.
// If an on-site job is in another city, the app will remind
// me to think about the commute before applying.

// Checks if a job title was provided.
const checkJobTitle = (jobTitle) => {
    if (jobTitle !== '') {
        return 'Job title provided';
    } else {
        return 'Job title missing';
    }
};

// Evaluates the IT job opportunity and returns a decision result.
export const evaluateJobOpportunity = (formData) => {

    const jobTitleStatus = checkJobTitle(formData.jobTitle);

    let suggestion = 'Review this opportunity carefully.';

    if (
        jobTitleStatus === 'Job title provided' &&
        formData.hourlyPay >= 20 &&
        formData.entryLevelFriendly &&
        formData.workType === 'remote'
    ) {
        suggestion = 'Great remote opportunity - Apply!';
    } else if (
        jobTitleStatus === 'Job title provided' &&
        formData.hourlyPay >= 20 &&
        formData.entryLevelFriendly &&
        formData.workType === 'hybrid'
    ) {
        suggestion = 'Good hybrid opportunity - Apply!';
    } else if (
        jobTitleStatus === 'Job title provided' &&
        formData.hourlyPay >= 20 &&
        formData.entryLevelFriendly &&
        formData.workType === 'onsite'
    ) {
        suggestion = 'Good on-site opportunity - Apply!';
    }

    // Check the location for on-site jobs.
    // This checks the city name, not the actual driving distance.

    // My thought process:
    // Rio pointed out that Fresno and fresno are not the same
    // when JavaScript compares strings.
    // I used toLowerCase() so the city can be entered
    // with uppercase or lowercase letters.

    // Step 5: Job Location correction based on Rio's feedback.
    // My thought process:
    // Rio explained that a controlled input is better when
    // the value is used in decision-making logic.
    // I changed Job Location to radio buttons.
    // The radio buttons have standardized values, so I no longer
    // need toLowerCase() to compare the city names.

    // Check the location for on-site jobs.
    // This checks the city name, not the actual driving distance.
    if (
        formData.workType === 'onsite' &&
        formData.jobLocation !== 'fresno' &&
        formData.jobLocation !== ''
    ) {
        suggestion = 'Consider the commute before applying.';
    }


    return {
        decision: suggestion,
        jobTitle: formData.jobTitle,
        hourlyPay: formData.hourlyPay,
        jobLocation: formData.jobLocation,
        workType: formData.workType,
        entryLevelFriendly: formData.entryLevelFriendly
    };
};
