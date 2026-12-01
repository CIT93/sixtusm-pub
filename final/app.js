console.log('App Loaded');

import * as formHandler from './form-handler.js';
import * as decision from './decision.js';
import * as ui from './ui.js';
import * as dataStore from './data-store.js';
import * as tableRender from './table-render.js';

// Stores all submitted IT job opportunities.
const jobOpportunities = dataStore.getFromLS();

// References the IT job opportunity form.
const jobDecisionForm = document.getElementById('jobDecisionForm');

// References the Clear Form button.
const clearFormButton = document.getElementById('clearFormButton');

// Step 6 - Correction Based on Rio's Feedback

// My thought process:
// After receiving feedback from Rio, I went back to
// review our Week 13 Carbon Footprint Calculator.
// I noticed that the validation DOM references,
// clearErrorMessages(), and validateForm() were all
// located inside app.js.
//
// My original thought was to keep the validation
// inside form-handler.js because it handles the
// form inputs. Although my validation was working,
// I now understand that this did not follow our
// course code style guide.
//
// I am correcting this by moving my validation logic
// into app.js while keeping my original validation
// rules and decision-making logic.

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
//
// Following Rio's feedback, I am also using
// style.display = 'none' to hide the error messages,
// just as we did in our Carbon Footprint Calculator.

// Clears and hides all previous validation error messages.
const clearErrorMessages = () => {
    jobTitleError.textContent = '';
    jobTitleError.style.display = 'none';

    hourlyPayError.textContent = '';
    hourlyPayError.style.display = 'none';

    jobLocationError.textContent = '';
    jobLocationError.style.display = 'none';

    workTypeError.textContent = '';
    workTypeError.style.display = 'none';
};

// Step 6 - Phase 2: Custom Form Validation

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

// Performs validation on the collected form inputs.
// @param {Object} formData - The collected form data.
// @returns {boolean} True if validation passes, false otherwise.
const validateForm = (formData) => {

    // Clear previous error messages before validating.
    clearErrorMessages();

    let isValid = true;

    // Rule 1: Job Title must contain at least 3 characters.
    if (formData.jobTitle.length < 3) {
        jobTitleError.textContent = 'Please enter a job title with at least 3 characters.';
        jobTitleError.style.display = 'block';
        isValid = false;
    }

    // Rule 2: Hourly Pay must be greater than $0
    // and no more than $200.
    if (formData.hourlyPay <= 0 || formData.hourlyPay > 200) {
        hourlyPayError.textContent = 'Please enter an hourly pay greater than $0 and no more than $200.';
        hourlyPayError.style.display = 'block';
        isValid = false;
    }

    // Rule 3: Job Location must be selected.
    // I changed this rule from text input validation
    // to radio button validation based on Rio's feedback.
    if (!formData.jobLocation) {
        jobLocationError.textContent = 'Please select a job location.';
        jobLocationError.style.display = 'block';
        isValid = false;
    }

    // Rule 4: Work Type must be selected.
    if (!formData.workType) {
        workTypeError.textContent = 'Please select a work type: Remote, Hybrid, or On-site.';
        workTypeError.style.display = 'block';
        isValid = false;
    }

    // Entry-Level Friendly is optional,
    // so no validation rule is needed.

    return isValid;
};

// Step 5 - Phase 1: Arrow Functions
// My thought process:
// I am changing my regular function expressions into arrow functions
// as Rio instructed. I am keeping the same logic from Step 4.
// I also moved my Delete and Edit functions above the submit function
// so they are defined before I reference them.

// Handles the Delete button click.
const handleDeleteEntry = (id) => {
    const indexToDelete = jobOpportunities.findIndex((entry) => {
        return entry.id === id;
    });

    if (indexToDelete !== -1) {
        jobOpportunities.splice(indexToDelete, 1);
        dataStore.saveToLS(jobOpportunities);

        tableRender.renderTable(jobOpportunities, { onDelete: handleDeleteEntry, onEdit: handleEditEntry });

        if (jobOpportunities.length === 0) {
            ui.hideDecision();
        }
    }
};

// Handles the Edit button click.
const handleEditEntry = (id) => {
    const entryToEdit = jobOpportunities.find((entry) => {
        return entry.id === id;
    });

    if (entryToEdit) {
        formHandler.populateFormForEdit(entryToEdit);
    }
};

// Handles the form submit event.
const handleFormSubmit = (e) => {
    e.preventDefault();

    const formData = formHandler.getFormInputs();
    console.log(formData);

    // Step 6 - Phase 2: Validate the form before saving.

    // My thought process:
    // During my Phase 1 testing, I noticed that the app
    // accepted empty inputs and saved an invalid entry.
    // I decided to call validateForm after getting the
    // form inputs but before evaluating the job opportunity.
    // If the validation returns false, I want the function
    // to stop immediately so no invalid entry is created
    // or saved to localStorage.
    // If the validation passes, the app can continue
    // with the existing decision-making logic.

    // Correction based on Rio's feedback:
    // validateForm is now located inside app.js,
    // so I no longer need to use formHandler.validateForm().

    if (!validateForm(formData)) {
        console.log('Form validation failed');
        return;
    }

    console.log('Form validation passed');

    const decisionResult = decision.evaluateJobOpportunity(formData);
    console.log(decisionResult);

    // Finds the existing entry's position when editing.
    let indexToUpdate = -1;

    if (formData.id) {
        indexToUpdate = jobOpportunities.findIndex((existingEntry) => {
            return existingEntry.id === formData.id;
        });
    }

    // Keeps the original timestamp when editing an existing entry.
    let entryTimestamp = new Date().toISOString();

    if (indexToUpdate !== -1) {
        entryTimestamp = jobOpportunities[indexToUpdate].timestamp;
    }

    // Creates an entry using the existing ID or a new ID.
    const entry = {
        ...formData,
        ...decisionResult,
        id: formData.id || dataStore.generateId(),
        timestamp: entryTimestamp
    };

    // Updates an existing entry or adds a new entry.
    if (formData.id) {
        if (indexToUpdate !== -1) {
            jobOpportunities[indexToUpdate] = entry;
            console.log(`Entry updated for ID: ${formData.id}`);
        } else {
            jobOpportunities.push(entry);
            console.log('Entry ID not found, added as new entry');
        }
    } else {
        jobOpportunities.push(entry);
        console.log('New entry added');
    }

    console.log(jobOpportunities);

    // Saves the updated job opportunity history.
    dataStore.saveToLS(jobOpportunities);

    // Displays the current decision result.
    ui.renderDecision(entry);

    // Refreshes the history table.
    tableRender.renderTable(jobOpportunities, { onDelete: handleDeleteEntry, onEdit: handleEditEntry });

    // Clears the form and resets the submit button.
    formHandler.clearForm();

    // Clears and hides validation error messages.
    clearErrorMessages();
};

// Handles the Clear Form button click.
const handleClearForm = () => {
    formHandler.clearForm();
    ui.hideDecision();

    // Step 6 - Correction Based on Rio's Feedback

    // My thought process:
    // Since clearErrorMessages is now located in app.js,
    // I need to call it here when the user clicks Clear Form.
    // This will clear both the form inputs and the
    // validation error messages.

    clearErrorMessages();
};

// Initializes the app and attaches event listeners.
const init = () => {
    clearErrorMessages();
    ui.hideDecision();

    tableRender.renderTable(jobOpportunities, { onDelete: handleDeleteEntry, onEdit: handleEditEntry });

    jobDecisionForm.addEventListener('submit', handleFormSubmit);
    clearFormButton.addEventListener('click', handleClearForm);
};

// Starts the app after the DOM has loaded.
document.addEventListener('DOMContentLoaded', init);

// Step 6 - Phase 2: Testing and Results

// My thought process:
// I tested my validation by submitting an empty form.
// All four custom error messages appeared, and the
// console displayed "Form validation failed."
// The app did not save another invalid entry.
//
// I then corrected the inputs by entering IT Help Desk
// Technician, $25 hourly pay, Fresno, and Remote.
// I also checked the Entry-Level Friendly checkbox.
//
// When I submitted the form again, all the previous
// error messages disappeared, and the console displayed
// "Form validation passed."
// The correct decision was displayed, and the new entry
// was successfully saved to localStorage.
//
// This helped me understand why validation needs to
// happen before evaluating and saving form data.
// I also learned how to reuse clearErrorMessages()
// to remove previous errors before validating again.

// Step 6 - Correction Testing and Results

// My thought process:
// After receiving feedback from Rio, I reviewed our
// Week 13 Carbon Footprint Calculator and moved my
// form validation logic from form-handler.js to app.js.
//
// I tested the application again by submitting an empty
// form and confirmed that all four validation error
// messages appeared correctly.
//
// I also tested a valid submission, the Clear Form
// button, and the Edit and Delete functionality.
//
// Finally, I refreshed the browser and confirmed that
// my saved job opportunity remained in the history table.
