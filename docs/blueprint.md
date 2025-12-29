# **App Name**: Function Runner

## Core Features:

- Ticket Price Calculation Form: HTML form for entering base price, demand, and days until event to calculate the final ticket price.
- Ticket Price Calculation Request: Sends a POST request to a specified URL (tool) with the ticket details and displays the result including any price increases.
- Error Handling: Display a user-friendly error message if the API request fails, improving the application's usability and user experience.
- Sum Calculation Form: A form for users to input two numbers and calculate their sum using a serverless function.
- Sum Calculation Request: Sends a POST request to another specified URL (tool) with the two numbers to sum, and displays the sum result.
- Loading State Handling: Show visual feedback during API requests to inform the user that the application is processing their request.
- Responsive Layout: The layout of the web app adapts to different screen sizes, ensuring optimal viewing experience on both desktop and mobile devices.

## Style Guidelines:

- Primary color: Vibrant blue (#29ABE2) to represent reliability and technology, inspired by the app's function-calling core.
- Background color: Light gray (#F5F5F5), a subtle backdrop that ensures the interface is clean and focuses on the interactive elements.
- Accent color: Green (#2ecc71), an analogous shade to the primary blue, signals actions and confirmations.
- Body and headline font: 'Inter', a sans-serif font that provides a modern, objective, and clean appearance.
- Code font: 'Source Code Pro' for displaying function information and responses clearly.
- A simple layout using grid to display results and use all available space in larger screens. Forms are on top in a one column design.
- Subtle loading animations during fetch requests to keep the user informed of processing.