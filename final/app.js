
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

    if (!formHandler.validateForm(formData)) {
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
};

// Handles the Clear Form button click.
const handleClearForm = () => {
    formHandler.clearForm();
    ui.hideDecision();
};

// Initializes the app and attaches event listeners.
const init = () => {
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
