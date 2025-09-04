# Frontend Mentor - Interactive rating component solution

This is my solution to the [Interactive rating component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/interactive-rating-component-koxpeBUmI). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the app depending on their device's screen size
- See hover states for all interactive elements on the page
- Select and submit a number rating
- See the "Thank you" card state after submitting a rating

### Screenshot

![Screenshot](./screenshot-rating.png)
![Screenshot](./screenshot-result.png)

### Links

- Solution URL: [My solution](https://www.frontendmentor.io/solutions/interactive-rating-component-with-css-and-js-Qe5dEHxhFe)
- Live Site URL: [Live site URL](https://interactive-rating-componentjiah.netlify.app/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox

### What I learned

In this project, I learned about accessible ways to hide radio buttons and how to toggle between the option content and the result content using my custom .visually-hidden CSS class.

```html
<div class="options mb-lg">
  <input type="radio" id="rate1" name="rating" value="1" />
  <label for="rate1">1</label>

  <input type="radio" id="rate2" name="rating" value="2" />
  <label for="rate2">2</label>

  <input type="radio" id="rate3" name="rating" value="3" />
  <label for="rate3">3</label>

  <input type="radio" id="rate4" name="rating" value="4" />
  <label for="rate4">4</label>

  <input type="radio" id="rate5" name="rating" value="5" />
  <label for="rate5">5</label>
</div>
```

```css
.options input[type="radio"] {
  clip: rect(0, 0, 0, 0);
  clip-path: inset(50%);
  opacity: 0;
  height: 1px;
  width: 1px;
  margin: -1px;
  overflow: hidden;
  white-space: nowrap;
  border: 0;

  position: absolute;
}

.visually-hidden {
  position: absolute;
  left: -100000px;
}
```

### Continued development

In future projects, I’ll focus on accessibility from the start so that I can build fully accessible experiences.

### Useful resources

- [Invisible Content Just for Screen Reader Users](https://webaim.org/techniques/css/invisiblecontent/)

## Author

- Frontend Mentor - [@JiaHe35354](https://www.frontendmentor.io/profile/JiaHe35354)
