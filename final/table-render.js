
// This module handles rendering the IT job opportunity history table.

let _currentCallbacks = {};

// Get reference to the table body.
const historyList = document.getElementById('history-list');
const historySection = document.getElementById('history-section');
const historyTable = document.getElementById('history-table');
const noEntriesMessage = document.getElementById('no-entries-message');

// Step 5 - Phase 1: Arrow Functions
// My thought process:
// I changed the regular function expressions into arrow functions
// as Rio instructed. I kept the same logic from Step 4 because
// the table was already working. I also kept the functions in
// the correct order so they are defined before they are used.

// Formats a timestamp into a local date string.
const formatDateForDisplay = (timestamp) => {
    const date = new Date(timestamp);

    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
};

// Step 5 - Correction: Entry-Level Friendly
// My thought process:
// Rio pointed out that showing true or false in the table
// is not very user-friendly. I used an if/else statement
// to display Yes when the checkbox is checked and No
// when it is not checked.
const formatEntryLevelFriendly = (value) => {
    if (value === true) {
        return 'Yes';
    } else {
        return 'No';
    }
};

// Creates and returns a single table row for a job opportunity.
const createTableRow = (entry) => {
    const row = document.createElement('tr');

    // Store the entry's unique ID on the row.
    row.dataset.id = entry.id;

    // Set the inner HTML of the row using a template literal.
    row.innerHTML = `
        <td>${formatDateForDisplay(entry.timestamp)}</td>
        <td>${entry.jobTitle}</td>
        <td>$${entry.hourlyPay}</td>
        <td>${entry.jobLocation}</td>
        <td>${entry.workType}</td>
        <td>${formatEntryLevelFriendly(entry.entryLevelFriendly)}</td>
        <td>${entry.decision}</td>
        <td class="action-cell">
            <button class="action-button edit" data-id="${entry.id}">Edit</button>
            <button class="action-button delete" data-id="${entry.id}">Delete</button>
        </td>
    `;

    return row;
};

// Handles clicks inside the history table.
const handleTableClick = (event) => {
    const target = event.target;

    if (target.classList.contains('delete') && typeof _currentCallbacks.onDelete === 'function') {
        // Extract the ID from the data-id attribute.
        const id = target.dataset.id;

        // Call the Delete function passed from app.js.
        _currentCallbacks.onDelete(id);
    }

    if (target.classList.contains('edit') && typeof _currentCallbacks.onEdit === 'function') {
        const id = target.dataset.id;
        _currentCallbacks.onEdit(id);
    }
};

// Renders the job opportunity history table.
export const renderTable = (data, callbacks) => {
    _currentCallbacks = callbacks;

    if (data.length === 0) {
        historySection.style.display = 'block';
        historyTable.style.display = 'none';
        noEntriesMessage.style.display = 'block';
    } else {
        historySection.style.display = 'block';
        historyTable.style.display = 'table';
        noEntriesMessage.style.display = 'none';
    }

    // Clear existing rows in the table body to avoid duplicates.
    historyList.innerHTML = '';

    // Loop through each job opportunity and create a table row.
    for (const entry of data) {
        const rowElement = createTableRow(entry);
        historyList.appendChild(rowElement);
    }
};

// Attach one click listener to the history table body.
document.querySelector('#history-list').addEventListener('click', handleTableClick);


// Step 5 - Phase 2: Job Location
// My thought process:
// In my Step 4 README, I planned to add Job Location because
// I wanted to consider where a job is located before applying.
// Since I added Job Location to my form, I also needed to
// display it in my job opportunity history table.
// I added a new column in index.html and updated createTableRow
// to show the location for each saved job opportunity.
// I kept the same table rendering logic from Step 4 because
// it was already working.

