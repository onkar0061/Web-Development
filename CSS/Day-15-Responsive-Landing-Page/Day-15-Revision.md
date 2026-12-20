# Day 15 – Responsive Landing Page (Revision Notes)

## 1. Project Overview

A responsive landing page is a website page designed to look good on different screen sizes, including desktops, tablets, and mobile phones.

In this project, we created a fictional company website called **NovaTech** using HTML5 and CSS3.

### Project Sections

1. Navigation bar
2. Hero section
3. Features section
4. Pricing section
5. Footer

---

## 2. Important Concepts

### 2.1 CSS Flexbox

Flexbox is a one-dimensional layout system used to arrange elements in a row or column.

**Important properties:**

| Property          | Purpose                                       |
| ----------------- | --------------------------------------------- |
| `display: flex`   | Enables Flexbox                               |
| `justify-content` | Aligns items horizontally along the main axis |
| `align-items`     | Aligns items along the cross axis             |
| `flex-direction`  | Sets row or column direction                  |
| `gap`             | Adds space between items                      |
| `flex-wrap`       | Allows items to move onto another line        |

**Example:**

```css
.navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
}
```

### 2.2 CSS Grid

CSS Grid is a two-dimensional layout system used to arrange elements in rows and columns.

**Example:**

```css
.features-container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 30px;
}
```

**Important properties:**

- `display: grid` – Enables Grid.
- `grid-template-columns` – Defines columns.
- `grid-template-rows` – Defines rows.
- `gap` – Adds spacing between grid items.
- `grid-column` – Controls how many columns an item occupies.

### 2.3 Media Queries

Media queries allow us to apply different CSS styles depending on the screen size or device characteristics.

**Syntax:**

```css
@media (max-width: 600px) {
    /* Mobile CSS */
}
```

**Project breakpoints:**

| Device  | Breakpoint      |
| ------- | --------------- |
| Desktop | Above 992px     |
| Tablet  | 601px–992px     |
| Mobile  | 600px and below |

**Example:**

```css
@media (max-width: 600px) {
    .features-container {
        grid-template-columns: 1fr;
    }
}
```

### 2.4 CSS Transitions

Transitions make changes in CSS properties happen smoothly over a specified duration.

**Example:**

```css
.feature-card {
    transition: 0.3s;
}
```

### 2.5 CSS Hover Effects

The `:hover` pseudo-class applies styles when the mouse pointer is over an element.

**Example:**

```css
.feature-card:hover {
    transform: translateY(-8px);
}
```

### 2.6 CSS Transform

The `transform` property changes an element's appearance or position.

Common functions:

- `translate()` – Moves an element.
- `scale()` – Changes its size.
- `rotate()` – Rotates an element.

**Example:**

```css
button:hover {
    transform: scale(1.05);
}
```

### 2.7 Object Fit

The `object-fit` property controls how an image fits inside its container.

```css
.feature-card img {
    width: 100%;
    height: 180px;
    object-fit: cover;
}
```

`cover` fills the container while maintaining the image's aspect ratio. Some parts of the image may be cropped.

### 2.8 Box Sizing

```css
* {
    box-sizing: border-box;
}
```

`border-box` includes padding and borders in an element's specified width and height.

---

## 3. Important HTML Concepts Used

### Semantic HTML

Semantic elements describe the purpose of different sections of a webpage.

| Element     | Purpose                |
| ----------- | ---------------------- |
| `<header>`  | Header section         |
| `<nav>`     | Navigation links       |
| `<main>`    | Main page content      |
| `<section>` | Groups related content |
| `<footer>`  | Footer section         |
| `<article>` | Independent content    |

### Anchor Links

Anchor links navigate to another section of the same page.

```html
<a href="#features">Features</a>

<section id="features">
    <h2>Features</h2>
</section>
```

The `href` value must match the target element's `id`.

### Image Alt Attribute

The `alt` attribute provides alternative text describing an image.

```html
<img src="image.jpg" alt="Developer working on a computer">
```

It improves accessibility and provides text when an image cannot load.

---

## 4. Important CSS Syntax

```css
/* Flexbox */
.container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 20px;
}

/* Grid */
.grid-container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 30px;
}

/* Media Query */
@media (max-width: 600px) {
    .grid-container {
        grid-template-columns: 1fr;
    }
}

/* Hover */
.card:hover {
    transform: translateY(-8px);
}

/* Transition */
.card {
    transition: 0.3s;
}
```

---

## 5. Common Mistakes

1. Forgetting the viewport meta tag in HTML.
2. Using fixed widths that cause horizontal scrolling on mobile.
3. Forgetting to test the website at different screen sizes.
4. Using media queries with incorrect breakpoint conditions.
5. Forgetting `box-sizing: border-box`.
6. Forgetting to set images to `width: 100%` when needed.
7. Using `display: flex` without understanding the main and cross axes.
8. Forgetting to match anchor links with section IDs.
9. Applying mobile styles without checking whether desktop styles are affected.
10. Forgetting transitions when adding hover effects that should animate smoothly.

---

## 6. Interview Questions and Answers

**Q1. What is responsive web design?**

Responsive web design is an approach to building websites that adapt to different screen sizes and devices.

**Q2. What is a media query?**

A media query applies CSS styles based on conditions such as screen width.

**Q3. What is the difference between Flexbox and Grid?**

Flexbox is mainly one-dimensional, arranging items in a row or column. Grid is two-dimensional, arranging items in rows and columns.

**Q4. What does `1fr` mean in CSS Grid?**

`1fr` represents one fraction of the available space in a grid container.

**Q5. What is the purpose of `box-sizing: border-box`?**

It makes the declared width and height include the content, padding, and border.

**Q6. What is the difference between `min-width` and `max-width`?**

- `min-width` sets the minimum allowed width.
- `max-width` sets the maximum allowed width.

**Q7. What is the purpose of `transition`?**

It creates a smooth visual change when a CSS property changes.

**Q8. What is the `:hover` pseudo-class?**

It applies CSS styles when the user points to an element with a mouse or another pointing device.

**Q9. What is the purpose of `object-fit: cover`?**

It fills the image container while maintaining the image's aspect ratio, potentially cropping the image.

**Q10. Why is the viewport meta tag important?**

It tells mobile browsers how to set the page's viewport width and initial scale.

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

---

## 7. Quick Revision Test

Try answering these questions without looking at the notes.

1. Which CSS property enables Flexbox?
2. Which CSS property creates a Grid layout?
3. What does `repeat(3, 1fr)` mean?
4. Which CSS feature makes a website responsive?
5. What does `max-width: 600px` mean in a media query?
6. What is the difference between `justify-content` and `align-items`?
7. Which pseudo-class is used for hover effects?
8. Which property creates smooth transitions?
9. What does `translateY(-8px)` do?
10. Why do we use `box-sizing: border-box`?

### Answers

1. `display: flex`
2. `display: grid`
3. Creates three equal-width columns.
4. Media queries, combined with flexible layouts and sizing.
5. Applies the styles when the viewport is 600px wide or narrower.
6. `justify-content` aligns items along the main axis; `align-items` aligns them along the cross axis.
7. `:hover`
8. `transition`
9. Moves an element upward by 8 pixels.
10. To include padding and borders within the declared width and height.

---

## 8. Day 15 Project Checklist

- [ ] Created the HTML structure.
- [ ] Created the navigation bar.
- [ ] Created the hero section.
- [ ] Created the features section.
- [ ] Created the pricing section.
- [ ] Created the footer.
- [ ] Applied Flexbox.
- [ ] Applied CSS Grid.
- [ ] Added tablet media queries.
- [ ] Added mobile media queries.
- [ ] Added hover effects.
- [ ] Added CSS transitions.
- [ ] Tested the page at different screen sizes.
- [ ] Created the README file.

---

## 9. Summary

In Day 15, we built a complete responsive landing page using HTML and CSS.

We practised:

- Flexbox
- CSS Grid
- Media Queries
- Responsive Web Design
- Hover Effects
- CSS Transitions
- Transform
- Object Fit
- Semantic HTML

**CSS Roadmap Status: Day 15 Completed**

You have now completed the 15-day CSS learning roadmap!
