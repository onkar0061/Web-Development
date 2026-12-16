# CSS Day 01 – Revision Notes

## 1. What is CSS?

CSS stands for Cascading Style Sheets.

CSS is used to style HTML webpages by changing colors, fonts, backgrounds, spacing, borders and layouts.

**Remember:**
- HTML creates webpage structure.
- CSS controls webpage appearance.

## 2. Three Ways to Apply CSS

### A. Inline CSS

CSS written directly inside an HTML element using the `style` attribute.

```html
<h1 style="color: blue;">Hello CSS</h1>
```

**Use:** Styling an individual HTML element.

### B. Internal CSS

CSS written inside the `<style>` tag in the HTML document's `<head>` section.

```html
<head>
    <style>
        h1 {
            color: red;
        }
    </style>
</head>
```

**Use:** Styling a single HTML page.

### C. External CSS

CSS written in a separate `.css` file.

HTML:

```html
<link rel="stylesheet" href="style.css">
```

CSS (`style.css`):

```css
h1 {
    color: blue;
}
```

**Use:** Maintaining styling separately from HTML. It is commonly preferred for larger websites.

## 3. CSS Syntax

```css
selector {
    property: value;
}
```

Example:

```css
h1 {
    color: blue;
    font-size: 30px;
}
```

| Term | Meaning |
|---|---|
| Selector | Selects HTML elements |
| Property | What we want to change |
| Value | The setting we want |
| Declaration | Property and value together |

## 4. CSS Selectors

### A. Element Selector

Selects all HTML elements with a particular tag name.

```css
h1 {
    color: blue;
}

p {
    color: green;
}
```

### B. Class Selector

Uses a dot (`.`) before the class name.

HTML:

```html
<p class="highlight">Hello</p>
<h1 class="highlight">Welcome</h1>
```

CSS:

```css
.highlight {
    background-color: aqua;
}
```

Multiple HTML elements can share the same class.

### C. ID Selector

Uses a hash (`#`) before the ID name.

HTML:

```html
<p id="about">About Me</p>
```

CSS:

```css
#about {
    color: brown;
}
```

An ID should be unique within an HTML document.

## 5. Class vs ID vs Element

| Selector | Symbol | Example |
|---|---|---|
| Element | No symbol | `h1` |
| Class | `.` | `.heading` |
| ID | `#` | `#heading` |

## 6. CSS Specificity and Cascade

For normal author CSS declarations, the general specificity order is:

1. ID selector
2. Class selector
3. Element selector

Inline styles have higher priority than these normal selector rules.

When specificity is equal, the later applicable declaration generally wins.

Example:

```html
<h1 id="title" class="heading" style="color: blue;">
    Hello
</h1>
```

```css
h1 {
    color: green;
}

.heading {
    color: red;
}

#title {
    color: orange;
}
```

Final text color: Blue, because inline CSS takes precedence here.

## 7. Common Mistakes

| Incorrect | Correct |
|---|---|
| `font: size 20px;` | `font-size: 20px;` |
| `.highligh` | `.highlight` |
| `color = red;` | `color: red;` |
| `heading {}` for a class | `.heading {}` |
| `heading {}` for an ID | `#heading {}` |
| CSS file not connected | Check the `<link>` path |

## 8. Interview Questions and Answers

**Q1. What is CSS?**

CSS stands for Cascading Style Sheets. It is used to style HTML webpages.

**Q2. What are the three ways to apply CSS?**

Inline, Internal and External CSS.

**Q3. What is Inline CSS?**

CSS written directly inside an HTML element using the style attribute.

**Q4. What is Internal CSS?**

CSS written inside the `<style>` tag in an HTML document.

**Q5. What is External CSS?**

CSS written in a separate `.css` file and connected using the `<link>` tag.

**Q6. Why is External CSS preferred?**

It separates HTML structure from CSS styling and allows multiple pages to share the same stylesheet.

**Q7. What is a CSS selector?**

A selector identifies which HTML elements should receive styling.

**Q8. What is the difference between class and ID?**

A class can be reused across multiple elements, while an ID should be unique within a document.

**Q9. Which symbol is used for a class selector?**

Dot (`.`).

**Q10. Which symbol is used for an ID selector?**

Hash (`#`).

## 9. Quick Revision Test

1. What does CSS stand for?
2. Which CSS method uses the `style` attribute?
3. Where do we write Internal CSS?
4. How do we connect an external CSS file?
5. Which selector uses a dot?
6. Which selector uses a hash?
7. Can multiple elements share the same class?
8. Should IDs be unique?
9. Which CSS property changes text size?
10. Which has higher specificity: ID or class?

## 10. Summary

Today I learned:
- Introduction to CSS.
- Inline, Internal and External CSS.
- CSS syntax.
- Element, Class and ID selectors.
- CSS specificity and cascade.
- How to connect CSS with HTML.

**CSS Day 01: Successfully Completed!**