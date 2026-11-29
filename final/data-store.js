
// This module handles localStorage for our IT job opportunity data.

// A unique key used to identify our data in localStorage.
const LOCAL_STORAGE_KEY = 'itJobOpportunities';

// Step 5 - Phase 1: Arrow Functions
// My thought process:
// I changed my three regular functions into arrow functions
// following Rio's instructions. I kept the same localStorage
// logic because it was already working in Step 4.
// I also kept the try and catch blocks so the app can handle
// errors when saving or loading data.

// Saves the job opportunities array to localStorage.
export const saveToLS = (array) => {
    try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(array));
        console.log('Data saved to localStorage Successfully!');
    } catch (error) {
        console.error(`Error saving data to localStorage: ${error}`);
    }
};

// Loads the job opportunities from localStorage.
export const getFromLS = () => {
    try {
        const dataString = localStorage.getItem(LOCAL_STORAGE_KEY);

        if (dataString) {
            return JSON.parse(dataString);
        }

        return [];

    } catch (error) {
        console.error(`Error loading data from localStorage: ${error}`);
        localStorage.removeItem(LOCAL_STORAGE_KEY);
        return [];
    }
};

// Generates a unique ID as a string for each job opportunity.
export const generateId = () => {
    return Date.now().toString();
};
