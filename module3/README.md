# Overview

This web application is designed to help users manage **Literary Universes**, including their works and characters, with the ability to upload and preview media. The goal of this project is to practice building a **full-featured interactive web app** using front-end technologies, while improving skills in **DOM manipulation, client-side storage, and responsive design**.

To test the app on your computer, simply open the `index.html` file in any modern web browser. The first page displays the **language selection bar**, the top search bar, and a container for universes. No server setup is required, as all data is stored in the browser's `localStorage`.

This software allows users to **create, read, update, and delete languages, universes, works, and characters**, as well as add media to each entity. It also includes a **dark/light theme toggle** and a **search function** for filtering items dynamically.

[Software Demo Video](http://youtube.link.goes.here)

# Web Pages

The app is a **single-page application**. All elements are dynamically generated:

- **Language Bar:** Displays all languages added by the user. Buttons include edit and delete icons.
- **Universes Container:** Shows all universes for the selected language. Each universe is a **card** that can expand to show its description, media, and associated works.
- **Works and Characters:** Nested inside universe cards, dynamically generated with media previews, edit/delete icons, and expansion toggles.
- **Top Bar:** Includes a search input to filter universes, works, and characters dynamically.

Transitions between sections happen dynamically: selecting a language updates the universes container, adding a work or character immediately updates the DOM, and toggling card headers shows/hides content.

# Development Environment

- **Text Editor:** Visual Studio Code  
- **Languages:** HTML, CSS, JavaScript (ES6)  
- **CSS Framework:** Tailwind CSS  
- **Icons:** Font Awesome 6  
- **Browser:** Google Chrome or any modern browser with ES6 support and localStorage  

# Useful Websites

* [MDN Web Docs - JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)  
* [Font Awesome](https://fontawesome.com/)  
* [CSS Tricks](https://css-tricks.com/)  
* [Stack Overflow](https://stackoverflow.com/)  

# Future Work

* Replace `prompt` dialogs with **custom modal forms** for better user experience.  
* Optimize rendering so only the affected elements update instead of re-rendering all universes.  
* Add **persistent backend storage** (Node.js + PostgreSQL) for multi-user support.  
* Enhance media handling, including **file size limits and drag-and-drop upload**.  
* Add **better validation** for input fields to prevent empty or duplicate entries.  
* Implement **animations and transitions** for expanding/collapsing cards.  
