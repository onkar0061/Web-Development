# CSS Day 06 – Advanced Selectors

## 1. Introduction

CSS selectors are used to select HTML elements and apply styles to them.

Today we learned five important advanced selectors:

1. Descendant Selector
2. Child Selector
3. Hover Selector
4. nth-child Selector
5. Attribute Selector

---

## 2. Descendant Selector

**Definition:** Selects all matching elements inside another element, including nested elements.

**Syntax:**
```css
.container p {
    color: gray;
}
```

**Example:**
```css
.container h2 {
    color: darkblue;
}
```

This selects all h2 elements inside the container.

---

## 3. Child Selector (>)

**Definition:** Selects only the direct children of a specified parent element.

**Syntax:**
```css
.parent > child {
    property: value;
}
```

**Example:**
```css
.container > h1 {
    color: darkgreen;
    text-align: center;
}
```

It selects only the h1 element that is a direct child of `.container`.

### Difference: Descendant vs Child

| Descendant | Child |
|---|---|
| Uses space | Uses `>` |
| Selects all matching nested elements | Selects only direct children |
| `.container p` | `.container > p` |

---

## 4. Hover Selector (:hover)

**Definition:** Applies CSS styles when the mouse pointer moves over an element.

**Syntax:**
```css
selector:hover {
    property: value;
}
```

**Example:**
```css
button:hover {
    background-color: orange;
    color: white;
    cursor: pointer;
}
```

Practical example:
```css
tr:hover {
    background-color: green;
    color: white;
}
```

Use cases:
- Buttons
- Navigation links
- Tables
- Images
- Cards

---

## 5. nth-child Selector

**Definition:** Selects an element based on its position among its siblings.

### First child
```css
li:nth-child(1) {
    color: red;
}
```

### Odd elements
```css
li:nth-child(odd) {
    background-color: lightgray;
}
```

Selects 1st, 3rd, 5th, etc.

### Even elements
```css
li:nth-child(even) {
    background-color: lightblue;
}
```

Selects 2nd, 4th, 6th, etc.

### Specific position
```css
tr:nth-child(2) {
    background-color: yellow;
}
```

Selects the second table row.

### Last child
```css
tr:last-child {
    font-weight: bold;
}
```

Selects the last table row.

---

## 6. Attribute Selector

**Definition:** Selects HTML elements based on their attributes or attribute values.

**Syntax:**
```css
element[attribute="value"] {
    property: value;
}
```

### Example 1: Text input
```css
input[type="text"] {
    border: 2px solid blue;
}
```

### Example 2: Email input
```css
input[type="email"] {
    border: 2px solid green;
}
```

### Example 3: Links
```css
a[target="_blank"] {
    color: red;
}
```

---

## 7. Important CSS Concepts

### Table styling
```css
table {
    width: 100%;
    border-collapse: collapse;
}

th, td {
    border: 1px solid black;
    padding: 10px;
    text-align: center;
}
```

### Text formatting
```css
font-weight: bold;
text-align: center;
color: blue;
```

### Background formatting
```css
background-color: lightblue;
```

---

## 8. Common Mistakes

1. Using a space instead of `>` when selecting direct children.
2. Using `li:nth-child()` when working with table rows instead of `tr:nth-child()`.
3. Forgetting to add `:hover` after the selector.
4. Forgetting the attribute selector square brackets.
5. Writing an incomplete border property.

Incorrect:
```css
input {
    border: blue;
}
```

Correct:
```css
input {
    border: 2px solid blue;
}
```

6. Forgetting CSS specificity when multiple selectors target the same element.
7. Forgetting to connect the CSS file using the link element.

---

## 9. Interview Questions and Answers

**Q1. What is a CSS selector?**

A: A CSS selector identifies HTML elements that need styling.

**Q2. What is a descendant selector?**

A: It selects matching elements inside another element, including nested elements.

**Q3. What is a child selector?**

A: It selects only direct children of a parent element.

**Q4. What is the difference between descendant and child selectors?**

A: Descendant uses a space and selects nested elements. Child uses `>` and selects only direct children.

**Q5. What is the :hover pseudo-class?**

A: It applies styles when the mouse pointer moves over an element.

**Q6. What is nth-child()?**

A: It selects an element based on its position among siblings.

**Q7. What is the difference between odd and even?**

A: Odd selects positions 1, 3, 5, etc. Even selects positions 2, 4, 6, etc.

**Q8. What is an attribute selector?**

A: It selects HTML elements based on their attributes.

**Q9. How do you select an email input?**

A:
```css
input[type="email"] {
    border: 2px solid green;
}
```

**Q10. What is CSS specificity?**

A: CSS specificity determines which CSS rule takes priority when multiple rules target the same element.

---

## 10. Quick Revision Test

1. Which symbol is used for a child selector?
2. Which pseudo-class applies styles on mouse hover?
3. How do you select odd table rows?
4. How do you select even table rows?
5. How do you select an input with type email?
6. What is the difference between `.container p` and `.container > p`?
7. Which selector selects the last child?
8. How do you make a button background orange on hover?

---

## 11. Summary

In CSS Day 06, we learned advanced selectors and used them in a practical Student Information project.

**Topics completed:**
- Descendant Selector
- Child Selector
- Hover Selector
- nth-child Selector
- Attribute Selector
- First and Last Child
- Alternate Table Row Colors
- Button Hover Effects

**Practical Project:** Student Information and Registration Table.

**Day 06 Status: Completed.**