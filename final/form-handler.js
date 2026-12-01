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

// Step 6 - Correction Based on Rio's Feedback

// My thought process:
// My original thought was to keep the form validation
// inside form-handler.js because this module handles
// the form inputs.
//
// After receiving feedback from Rio, I went back to
// review our Carbon Footprint Calculator and noticed
// that the validation logic was located inside app.js.
//
// I am keeping form-handler.js responsible for collecting,
// populating, and clearing the form inputs.
// I am not changing my original validation rules
// or adding any new functionality.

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
//
// In my original implementation, I called clearErrorMessages()
// inside the clearForm function.
//
// After receiving Rio's feedback, I moved clearErrorMessages()
// into app.js. It is now called from app.js when the form
// is cleared or successfully submitted.
//
// This follows the structure of our Carbon Footprint Calculator
// and keeps the form handling and validation logic separate.

// Clears all form inputs and resets the submit button.
export const clearForm = () => {
    jobDecisionForm.reset();
    entryLevelFriendlyInput.checked = false;

    submitButton.textContent = 'Check Opportunity';
    entryIdInput.value = '';

    console.log('Form cleared');
};

// Step 6 - Phase 3: Original Testing and Results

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
// After moving the validation logic into app.js,
// I need to repeat these tests to make sure everything
// still works as expected.