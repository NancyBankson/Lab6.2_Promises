# Promises and Error Handling Tracker

## Overview

In this lab, we explored promises.  I created an e-commerce dashboard that fetches data including, product details, user reviews, and sales reports.  Promises were used to fetch the data and setTimer was used to mimic time to fetch.  Math.random was used to generate random errors.

## Features

Part 1: Set Up Your Project

1. Create a New Project:

    -Set up a new project folder, initialize it with npm init -y, and install any necessary dependencies, such as TypeScript.

2. Create an apiSimulator.ts file:

    - This file will contain functions that simulate API requests using Promises.
    - Each function should return a Promise that resolves with mock data after a delay, or rejects with an error message.

Part 2: Implement API Simulation Functions

Simulate Asynchronous API Calls:

Create the following functions in apiSimulator.ts, ensuring each returns a Promise:

    - fetchProductCatalog(): Simulates fetching a list of products, each with id, name, and price.
        - Resolve the Promise with an array of mock products after a 1-second delay.
        - Use Math.random() to sometimes reject the Promise with an error message, e.g., "Failed to fetch product catalog".

Continue with fetchProductReviews() and fetchSalesReport() functions similarly, adding realistic mock data and a chance for rejection.

    - fetchProductReviews(productId: number): Simulates fetching reviews for a product.

        - Resolve the Promise with an array of reviews after a 1.5-second delay.
        - Reject the Promise randomly with an error message, e.g., "Failed to fetch reviews for product ID ${productId}".

    - fetchSalesReport(): Simulates fetching a sales report with totalSales, unitsSold, and averagePrice.

        - Resolve the Promise with a mock sales report after a 1-second delay.
        - Reject randomly with an error message, e.g., "Failed to fetch sales report".

Part 3: Build the Main Application Logic

1. Create an index.ts file to contain the main logic of your application.

2. Write a Function to Handle API Calls and Display Data:

    - Use fetchProductCatalog() to fetch product details and display them.
    - For each product, fetch the reviews using fetchProductReviews(productId).
    - After fetching products and reviews, retrieve the sales report using fetchSalesReport().

3. Implement Error Handling Using Promises:

    - Use .catch() to handle any errors from fetchProductCatalog(), fetchProductReviews(), and fetchSalesReport().
    - Display error messages to the console if any of the calls fail.
    - Use .finally() to log a message indicating that all API calls have been attempted.

Part 4: Custom Error Classes

1. Create Custom Error Classes for different error scenarios:
    - NetworkError for network-related issues.
    - DataError for data-related issues (e.g., missing fields in the API response).
2. Update API Simulation Functions to use these custom error classes when rejecting Promises.

## Tools

- HTML
- CSS
- JavaScript
- TypeScript

## Reflection Questions

I found this lab challenging.  It is difficult to get the syntax just right.  I find the arrow functions the most challenging.  I had a syntax error because I put parenthesis at the end of the function name instead of in the parenthesis before the arrow and I needed a classmate to point out the error.  Most other errors I could figure out by reading the information provided by VS Code.  It was also challenging to figure out how to pass arrays of objects into the functions.  The examples used simple variables or just console logs, so it was hard to make the jump to more complex variable types.  Working with the other students and going to office hours helped me get things working.
