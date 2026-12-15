# Frontend Mentor - Sunnyside agency landing page solution

This is my solution to the [Sunnyside agency landing page challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/sunnyside-agency-landing-page-7yVs3B6ef). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [Project structure](#project-structure)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size
- See hover states for all interactive elements on the page
- Open and close the navigation menu on mobile

### Screenshot

![](./Screenshot.jpg)

### Links

- Solution URL: _add your GitHub repository link here_
- Live Site URL: _add your Vercel / Netlify / GitHub Pages link here_

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties (variables)
- CSS Flexbox and CSS Grid
- Mobile-first workflow with one media query (`min-width: 768px`)
- `<picture>` element to load different images for mobile and desktop
- JavaScript (DOM manipulation and event listeners)

### Project structure

```
sunny/
├── index.html        # page markup
├── style.css         # all styles
├── script.js         # mobile menu logic
├── assets/
│   └── images/       # logo, icons, desktop/ and mobile/ pictures
├── design/           # design files given by Frontend Mentor
├── Screenshot.jpg
├── style-guide.md
└── README.md
```

### What I learned

- How to use the `<picture>` and `<source media="...">` elements to serve different images on mobile and desktop.
- How to build the mobile menu with JavaScript: `querySelector`, `addEventListener`, and `classList.toggle()` to add/remove an `open` class.
- How to use `aria-expanded` so screen readers know if the menu is open.
- How to use `::after` to draw the coloured highlight under the "Learn more" links.
- How to use `clip-path: polygon()` to cut the small corner on the mobile menu.
- When to use Grid (gallery, services) and when to use Flexbox (nav, features).

```js
menuBtn.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", isOpen);
});
```

### Continued development

- Add a close-on-outside-click behaviour for the mobile menu.
- Add small scroll animations.
- Practice building the same page with React components.

## Author

- GitHub - [add your GitHub profile link](https://github.com/)
- Frontend Mentor - [add your Frontend Mentor profile link](https://www.frontendmentor.io/)
