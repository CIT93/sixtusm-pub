// References the IT job opportunity form.
const jobDecisionForm = document.getElementById('jobDecisionForm');

// References the hidden Entry ID input for editing.
const entryIdInput = jobDecisionForm.querySelector('#entryId');

// References the form submit button.
const submitButton = jobDecisionForm.querySelector('#submitButton');

// References the Job Title input.
const jobTitleInput = jobDecisionForm.querySelector('#jobTitle');

// References the Hourly Pay input.
const hourlyPayInput = jobDecisionForm.querySelector('#hourlyPay');

// References the Job Location input.
const jobLocationRadios = jobDecisionForm.querySelectorAll('input[name="jobLocation"]');

// References the Work Type radio buttons.
const workTypeRadios = jobDecisionForm.querySelectorAll('input[name="workType"]');

// References the Entry-Level Friendly checkbox.
const entryLevelFriendlyInput = jobDecisionForm.querySelector('#entryLevelFriendly');

// Step 6 - Phase 2: Custom Form Validation

// My thought process:
// In Phase 1, I disabled the browser's default validation
// and added error message containers to my HTML.
// When I tested the empty form, I noticed that the app
// accepted and saved incomplete job information.
// I want to prevent this by using JavaScript to validate
// the inputs before saving any job opportunity.
// My first step is to reference the error message containers
// so I can display custom error messages when needed.
// I am using our Carbon Footprint Calculator as a guide
// and following the validation rules I planned in my README.

// References the error message containers.
const jobTitleError = jobDecisionForm.querySelector('#jobTitleError');
const hourlyPayError = jobDecisionForm.querySelector('#hourlyPayError');
const jobLocationError = jobDecisionForm.querySelector('#jobLocationError');
const workTypeError = jobDecisionForm.querySelector('#workTypeError');

// Step 6 - Clear Error Messages

// My thought process:
// I remember from our Carbon Footprint Calculator that
// old error messages need to be cleared before validating
// the form again.
// If the user corrects an input and submits the form,
// I do not want the previous error message to remain.
// I decided to create a separate function so I can reuse
// it during validation and when clearing the form.

// Clears all previous validation error messages.
const clearErrorMessages = () => {
    jobTitleError.textContent = '';
    hourlyPayError.textContent = '';
    jobLocationError.textContent = '';
    workTypeError.textContent = '';
};

// Step 6 - Phase 2: Custom Validation Rules

// My thought process:
// In my Step 5 README, I planned the validation rules
// for my IT Job Opportunity Decision Helper.
// I want to make sure the information entered by the user
// is valid before the app makes a decision or saves an entry.
//
// I decided to follow the same approach we used in our
// Carbon Footprint Calculator by using a boolean variable
// and separate if statements for each validation rule.
//
// I am using separate if statements because I want the user
// to see all the errors at once instead of one at a time.
// If any input fails validation, isValid will become false.

export const validateForm = (formData) => {

    // Clear previous error messages before validating.
    clearErrorMessages();

    let isValid = true;

    // Rule 1: Job Title must contain at least 3 characters.
    if (formData.jobTitle.length < 3) {
        jobTitleError.textContent = 'Please enter a job title with at least 3 characters.';
        isValid = false;
    }

    // Rule 2: Hourly Pay must be greater than $0
    // and no more than $200.
    if (formData.hourlyPay <= 0 || formData.hourlyPay > 200) {
        hourlyPayError.textContent = 'Please enter an hourly pay greater than $0 and no more than $200.';
        isValid = false;
    }

    // Rule 3: Job Location must be selected.
    // I changed this rule from text input validation
    // to radio button validation based on Rio's feedback.
    if (!formData.jobLocation) {
        jobLocationError.textContent = 'Please select a job location.';
        isValid = false;
    }

    // Rule 4: Work Type must be selected.
    if (!formData.workType) {
        workTypeError.textContent = 'Please select a work type: Remote, Hybrid, or On-site.';
        isValid = false;
    }

    // Entry-Level Friendly is optional,
    // so no validation rule is needed.

    return isValid;
};

// Gets the value of the selected radio button.
const getSelectedRadioValue = (radioButtons) => {
    for (const radio of radioButtons) {
        if (radio.checked) {
            return radio.value;
        }
    }
};

// Sets the selected radio button when editing an entry.
const setSelectedRadioValue = (radioButtons, valueToSet) => {
    for (const radio of radioButtons) {
        if (radio.value === valueToSet) {
            radio.checked = true;
            break;
        }
    }
};

// Populates the form with an existing job opportunity for editing.
export const populateFormForEdit = (entry) => {
    entryIdInput.value = entry.id;
    jobTitleInput.value = entry.jobTitle;
    hourlyPayInput.value = entry.hourlyPay;
    entryLevelFriendlyInput.checked = entry.entryLevelFriendly;

    // My thought process: I used the same helper function as Work Type
    // so the saved job location will be selected when editing an entry.
    setSelectedRadioValue(jobLocationRadios, entry.jobLocation);

    setSelectedRadioValue(workTypeRadios, entry.workType);

    submitButton.textContent = 'Update Entry';
    console.log(`Form populated for editing entry id: ${entry.id}`);
};

// Gets all values from the IT job opportunity form.
export const getFormInputs = () => {
    return {
        id: entryIdInput.value || null,
        jobTitle: jobTitleInput.value,
        hourlyPay: Number(hourlyPayInput.value),
        jobLocation: getSelectedRadioValue(jobLocationRadios),
        workType: getSelectedRadioValue(workTypeRadios),
        entryLevelFriendly: entryLevelFriendlyInput.checked
    };
};

// Step 6 - Phase 3: Clear Form Error State

// My thought process:
// I noticed that clearing the form inputs alone is not enough.
// The custom error messages also need to disappear when
// the user clicks the Clear Form button.
// Instead of repeating the same code, I decided to reuse
// my clearErrorMessages() function from Phase 2.
// This keeps my code organized and avoids duplication.

// Clears all form inputs and resets the submit button.
export const clearForm = () => {
    jobDecisionForm.reset();
    entryLevelFriendlyInput.checked = false;

    // Clear all custom validation error messages.
    clearErrorMessages();

    submitButton.textContent = 'Check Opportunity';
    entryIdInput.value = '';

    console.log('Form cleared');
};

// Step 6 - Phase 3: Testing and Results

// My thought process:
// I tested the error state by submitting an empty form.
// All four error messages appeared in red and bold.
//
// I then clicked the Clear Form button to see if the
// error messages would disappear.
//
// The form cleared successfully, all error messages
// disappeared, and my saved job opportunities remained
// in the history table.
//
// This helped me understand how reusing clearErrorMessages()
// allows me to clear validation errors without repeating code.