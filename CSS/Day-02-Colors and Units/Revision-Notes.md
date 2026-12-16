# CSS Day 02 – Revision Notes: Colors and Units

## 1. CSS Colors

CSS provides different ways to apply colors to HTML elements.

### Color Names

Use predefined color names.

```css
h1 {
    color: red;
    background-color: yellow;
}
```

### HEX Colors

HEX represents colors using hexadecimal values.

Syntax: `#RRGGBB`

Examples:

- `#FF0000` – Red
- `#00FF00` – Green
- `#0000FF` – Blue
- `#FFFFFF` – White
- `#000000` – Black

### RGB Colors

RGB stands for Red, Green, and Blue.

Syntax: `rgb(red, green, blue)`

Each value ranges from 0 to 255.

Example:

```css
p {
    color: rgb(255, 0, 0);
}
```

## 2. CSS Units

CSS units determine the size of elements, text, spacing, and other properties.

### Pixels (`px`)

- Fixed-size unit.
- Does not depend on the parent font size.

```css
h1 {
    font-size: 24px;
}
```

### Em (`em`)

- Relative to the parent element's font size when used for `font-size`.

Example: Parent font size = 20px.

`2em = 40px`

```css
.child {
    font-size: 2em;
}
```

### Rem (`rem`)

- Relative to the root HTML element's font size.

Example: Root font size = 16px.

`2rem = 32px`

```css
h1 {
    font-size: 2rem;
}
```

### Percentage (`%`)

- Relative to the relevant parent size, depending on the CSS property.
- For width, it is commonly based on the containing block's width.

Example: Parent width = 500px.

`50% = 250px`

```css
.container {
    width: 80%;
}
```

## 3. Important CSS Properties

| Property | Purpose |
|---|---|
| `color` | Text color |
| `background-color` | Background color |
| `width` | Element width |
| `height` | Element height |
| `padding` | Space inside an element |
| `margin` | Space outside an element |
| `border` | Element border |
| `border-radius` | Rounded corners |
| `text-align` | Text alignment |
| `font-size` | Text size |

## 4. CSS Selectors

### Class Selector

Selects elements using a class name.

```css
.card {
    background-color: white;
}
```

### Descendant Selector

Selects elements inside another element.

```css
.container p {
    color: gray;
}
```

### Specific Descendant Selector

```css
.color-card p {
    font-size: 14px;
}
```

## 5. Flexbox Basics

Flexbox helps arrange elements in a flexible layout.

```css
.color-container {
    display: flex;
    gap: 20px;
    justify-content: center;
    flex-wrap: wrap;
}
```

Important properties:

- `display: flex` – Enables Flexbox.
- `gap` – Adds space between items.
- `justify-content` – Aligns items along the main axis.
- `flex-wrap` – Allows items to move to another row.

## 6. Practical Example

```css
.color-card {
    width: 180px;
    padding: 15px;
    background-color: #FFFFFF;
    border: 1px solid #DDDDDD;
    border-radius: 10px;
    text-align: center;
}
```

## 7. Common Mistakes

1. Forgetting the `#` before HEX colors.
2. Using RGB values outside the 0–255 range.
3. Confusing `em` with `rem`.
4. Forgetting that percentage sizing depends on the relevant containing dimensions.
5. Confusing margin with padding.
6. Nesting CSS selectors incorrectly instead of writing separate rules.

## 8. Interview Questions and Answers

**Q1. What is HEX in CSS?**

HEX is a hexadecimal color format used to define colors.

**Q2. What is RGB?**

RGB stands for Red, Green, and Blue.

**Q3. What is the difference between `px` and `%`?**

`px` is a fixed unit, while `%` is relative to a containing dimension.

**Q4. What is the difference between `em` and `rem`?**

`em` is relative to the parent font size when used for font sizing. `rem` is relative to the root HTML font size.

**Q5. What is padding?**

Padding is the space between an element's content and its border.

**Q6. What is margin?**

Margin is the space outside an element's border.

**Q7. What is Flexbox?**

Flexbox is a CSS layout system used to arrange and align elements.

## 9. Quick Revision Test

1. What does `#FFFFFF` represent?
2. What is the maximum value of an RGB channel?
3. If the parent font size is 20px, what is `2em`?
4. If the root font size is 16px, what is `2rem`?
5. If the parent width is 400px, what is `25%`?
6. Which property creates space inside an element?
7. Which property enables Flexbox?
8. What does `border-radius` do?

## 10. Summary

In Day 02, we learned CSS color formats, relative and fixed units, selectors, spacing, borders, and basic Flexbox.

We also created a practical project called **My Color Palette** to apply these concepts.

**Status: Completed**