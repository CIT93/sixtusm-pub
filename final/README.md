# My Decision Making App

## Project Title

IT Job Opportunity Decision Helper

## Description

This app helps me decide if an IT job opportunity is worth applying for. It will let me enter information about the job, such as the job title, pay, work type, and whether the position is entry-level friendly. The goal is to help me compare opportunities and make better decisions about which IT jobs I should apply for.

## Input Types Used

- Text input for the Job Title because I need to identify the position I am considering.
- Number input for Hourly Pay because pay is an important part of deciding if a job is a good fit.
- Radio buttons for Work Type so I can choose between Remote, Hybrid, or On-site.
- Checkbox for Entry-Level Friendly because I want to know if the job matches my current level of experience.

## Color Palette

- `#F4F7FB` - Main Background
- `#1F2937` - Primary Text
- `#2563EB` - Main Button and Accent
- `#DBEAFE` - Form and Highlight Background
- `#FFFFFF` - Form/Input Background

```
```

## Step 5 Planning

For Step 5, I would like to add a Job Location input to my IT Job Opportunity Decision Helper. This will allow me to enter the city where the job is located.

I would update my decision.js file to consider the job location when deciding if a position is a good opportunity. For example, if the job is on-site and too far away, the app could suggest that I think about the commute before applying.

I think this would make my app more useful because location is another important factor I consider when looking for IT jobs.

```
```

## Step 6 Planning: Validation

For Step 6, I plan to add form validation to my IT Job Opportunity Decision Helper. I want to make sure the user enters the correct information before the app makes a decision or saves the job opportunity.

### 1. Job Title

**Required State:** The Job Title is required. The user must enter a job title.

**Boundary Rules:** The job title must contain at least 3 characters and cannot be empty.

**Error Message:** Please enter a job title with at least 3 characters.

### 2. Hourly Pay

**Required State:** Hourly Pay is required.

**Boundary Rules:** The hourly pay must be greater than $0 and cannot be a negative number. The maximum hourly pay will be $200.

**Error Message:** Please enter an hourly pay greater than $0 and no more than $200.

### 3. Job Location

**Required State:** Job Location is required because I want to consider the location when making my decision.

**Boundary Rules:** The user must select Fresno, Modesto, Merced, or Other.

**Error Message:** Please select a job location.

**Update Based on Rio's Feedback:** I changed the Job Location from a text input to radio buttons with standardized values. This prevents case-sensitive comparison issues and removes the need to use toLowerCase().

### 4. Work Type

**Required State:** The user must select a work type.

**Boundary Rules:** The selection must be Remote, Hybrid, or On-site.

**Error Message:** Please select a work type: Remote, Hybrid, or On-site.

### 5. Entry-Level Friendly

**Required State:** The checkbox is optional because not every job is entry-level friendly.

**Boundary Rules:** The checkbox can be checked or unchecked.

**Error Message:** No error message is needed because this field is optional.

