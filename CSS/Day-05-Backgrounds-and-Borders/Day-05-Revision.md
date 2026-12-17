# CSS Day 05 – Revision Notes
## Topic: Backgrounds and Borders

### 1. Background Color
The `background-color` property sets the background color of an element.

**Syntax:**
```css
body {
    background-color: lightyellow;
}
```

### 2. Background Image
The `background-image` property adds an image as an element's background.

**Syntax:**
```css
body {
    background-image: url("Images/Nature.jpg");
}
```

### 3. Background Repeat
Controls whether a background image repeats.

```css
background-repeat: no-repeat;
background-repeat: repeat;
background-repeat: repeat-x;
background-repeat: repeat-y;
```

### 4. Background Size
Controls the size of a background image.

```css
background-size: cover;
background-size: contain;
```

- `cover`: Covers the entire element.
- `contain`: Displays the complete image within the element.

### 5. Background Position
Controls the position of a background image.

```css
background-position: center;
background-position: top;
background-position: bottom;
background-position: left;
background-position: right;
```

### 6. CSS Border
Adds a border around an HTML element.

**Syntax:**
```css
.card {
    border: 2px solid blue;
}
```

Border styles:
- solid
- dashed
- dotted
- double

### 7. Border Radius
Creates rounded corners around an element.

```css
border-radius: 5px;
border-radius: 15px;
border-radius: 25px;
border-radius: 50%;
```

### 8. Box Shadow
Adds shadow effects around an element.

**Syntax:**
```css
box-shadow: horizontal vertical blur color;
```

**Example:**
```css
.card {
    box-shadow: 2px 4px 10px grey;
}
```

### 9. Important CSS Properties

| Property | Purpose |
|---|---|
| padding | Space inside an element |
| width | Sets element width |
| margin-top | Adds top margin |
| display: flex | Creates a flex container |
| gap | Adds space between items |
| justify-content | Aligns items along the main axis |

---

## Common Mistakes

1. Forgetting quotation marks around image paths.
2. Using an incorrect image file path.
3. Forgetting the `px` unit when specifying pixel values.
4. Missing semicolons after CSS declarations.
5. Confusing `padding` with `margin`.
6. Using `background-size: contain` when a full background cover is required.

---

## Interview Questions and Answers

**Q1. What is background-color?**

It changes the background color of an HTML element.

**Q2. What is background-image?**

It adds an image behind an element's content.

**Q3. What is the difference between cover and contain?**

Cover fills the element, while contain fits the complete image inside it.

**Q4. What is border-radius?**

It creates rounded corners around an element.

**Q5. What is box-shadow?**

It adds shadow effects around an element.

**Q6. What is the difference between padding and margin?**

Padding is the space inside an element's border. Margin is the space outside the border.

**Q7. What does background-repeat: no-repeat do?**

It prevents the background image from repeating.

**Q8. What does justify-content: center do?**

It centers flex items along the main axis.

---

## Quick Revision Test

1. Which property changes an element's background color?
2. Which property adds an image as a background?
3. Which value prevents background image repetition?
4. What is the difference between cover and contain?
5. Which property creates rounded corners?
6. Which property adds shadows?
7. What does padding do?
8. Which CSS property creates a flex container?
9. Which property adds space between flex items?
10. What is the difference between margin and padding?

---

## Summary

In Day 05, we learned how to:

- Apply background colors and images.
- Control background image repetition, size and position.
- Add borders to elements.
- Create rounded corners.
- Apply shadow effects.
- Style and align cards using Flexbox.

**CSS Day 05 – Completed Successfully!**