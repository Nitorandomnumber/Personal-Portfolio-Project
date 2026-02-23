# Personal Portfolio Website

**Author:** Drexler James M. Calano (BS in Information Technology)  
**Submission Date:** February 20, 2026  

## Project Overview
This project is a fully responsive, multi-page personal portfolio website designed to showcase my skills, educational background, professional experience, and coding projects. Built using pure HTML, CSS, and vanilla JavaScript, the system reflects real-world web development practices. It incorporates modern UI/UX principles, dynamic content rendering, external API integrations, and fully validated user transaction features to simulate a complete web system.

## Technologies Used
* **Frontend:** HTML5, CSS3, JavaScript (ES6+)
* **Libraries/Assets:** Typed.js (Typing animation), FontAwesome (Icons), Devicon (Tech stack icons)
* **Storage:** Browser LocalStorage (for theme preferences and simulated database)

---

## APIs Integrated
To meet the project requirements and enhance functionality, the following three (3) APIs were integrated:

1. **GitHub REST API** * **Purpose:** Dynamically fetches and displays my live public repositories on the "Projects" (`portfolio.html`) page. It retrieves the repository name, description, and primary programming language used, ensuring my portfolio is always up-to-date with my latest code.
2. **EmailJS API**
   * **Purpose:** Powers the Contact Form (`contact.html`). It processes user inquiries and securely routes the form data directly to my email address without requiring a custom backend server.
3. **TimeAPI.io** * **Purpose:** Fetches the accurate, real-world current time for the "Asia/Manila" timezone. This is used by a JavaScript ticking function to display a live, synchronized system clock in the footer of the website. (Includes a fallback to the local system clock if the fetch fails).

---

## Transaction Features
The website includes two (2) fully functional transaction features that allow users to submit and process data:

1. **Contact Inquiry Form**
   * **Description:** Located on the Contact page, this feature allows visitors to send me a direct email. 
   * **Processing & Validation:** It utilizes JavaScript to validate that no fields are empty before submission. Upon clicking submit, the button state changes to "Sending..." (disabling multiple clicks), processes the data via EmailJS, and returns a success or error alert based on the API response.
2. **Interactive Feedback/Comment System**
   * **Description:** A custom comment section on the Contact page where users can leave feedback.
   * **Processing & Validation:** Validates user inputs and sanitizes the text to prevent basic HTML injection. The transaction simulates database recording by saving the user's name, timestamp, and message to the browser's `localStorage`. Upon submission, the UI immediately processes the data and dynamically updates a sliding carousel to display the newly added comment.

---

## Bonus & Creative Features
* **Custom Theme Switcher:** A settings panel that allows users to toggle between Light/Dark mode and choose from 5 different accent colors. Preferences are saved via `localStorage` so the theme persists across pages and reloads.
* **Dynamic Age Calculator:** Automatically calculates and updates my current age on the "About" page based on my birthdate.
* **Custom Lightbox:** An interactive image viewer on the gallery page for a better user experience.

---

## How to Run / View the Project

1. **Download/Clone:** Extract the project folder to your local machine.
2. **Open the Website:** Simply double-click on `index.html` to open the website in your default web browser. 
   * *Alternative:* For the best experience, open the project folder in a code editor like VS Code and use the **Live Server** extension.
3. **Internet Connection:** Please ensure you have an active internet connection when viewing the site. The external APIs (GitHub, EmailJS, TimeAPI) and CDN libraries (FontAwesome, Devicons) require internet access to function and render properly.