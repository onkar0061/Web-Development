# CSS Day 11 – Revision Notes
## Topic: CSS Grid Basics

### 1. What is CSS Grid?

CSS Grid is a two-dimensional layout system used to arrange HTML elements into rows and columns.

It allows developers to create structured and responsive layouts.

### 2. display: grid

Activates CSS Grid on a parent element.

```css
.grid-container {
    display: grid;
}
```

### 3. grid-template-columns

Defines the number and width of columns.

Example:

```css
grid-template-columns: 200px 200px 200px;
```

Creates three columns, each 200px wide.

### 4. fr Unit

`fr` stands for fractional unit.

It distributes available space proportionally.

Example:

```css
grid-template-columns: 1fr 1fr 1fr;
```

Creates three equal-width columns.

Another example:

```css
grid-template-columns: 1fr 2fr 1fr;
```

The second column receives twice the space of the first and third columns.

### 5. gap

Adds spacing between grid rows and columns.

```css
gap: 20px;
```

Separate row and column spacing:

```css
row-gap: 20px;
column-gap: 10px;
```

### 6. grid-auto-rows

Controls the height of automatically generated rows.

```css
grid-auto-rows: 120px;
```

Automatically generated rows will have a height of 120px.

### 7. place-items

Aligns grid items horizontally and vertically.

```css
place-items: center;
```

It is shorthand for:

```css
align-items: center;
justify-items: center;
```

### 8. Complete Practical Example

```css
.grid-container {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    grid-auto-rows: 120px;
    place-items: center;
    gap: 20px;
}
```

### 9. Common Mistakes

**Mistake 1:** Using commas in grid-template-columns.

Incorrect:

```css
grid-template-columns: 1fr, 1fr, 1fr;
```

Correct:

```css
grid-template-columns: 1fr 1fr 1fr;
```

**Mistake 2:** Forgetting `display: grid`.

**Mistake 3:** Confusing `fr` with fixed pixel values.

**Mistake 4:** Applying grid container properties to child elements.

### 10. Interview Questions and Answers

**Q1. What is CSS Grid?**

CSS Grid is a two-dimensional layout system used to arrange elements in rows and columns.

**Q2. What does display: grid do?**

It converts an element into a grid container.

**Q3. What is the fr unit?**

It represents a fraction of available space.

**Q4. What does grid-template-columns do?**

It defines the number and width of columns.

**Q5. What is the purpose of gap?**

It adds spacing between grid items.

**Q6. What does grid-auto-rows do?**

It controls the height of automatically generated rows.

**Q7. What does place-items do?**

It combines horizontal and vertical item alignment.

### 11. Quick Revision Test

1. Which property activates CSS Grid?
2. What does 1fr mean?
3. How do you create three equal columns?
4. Which property adds spacing between grid items?
5. What is the purpose of grid-auto-rows?
6. What does place-items do?

### 12. Summary

Today I learned CSS Grid basics, including grid containers, columns, fractional units, gaps, automatic row heights, and item alignment.

**Day 11 – Completed**