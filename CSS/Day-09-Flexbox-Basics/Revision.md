# CSS Day 09 – Flexbox Basics

## 1. What is Flexbox?

Flexbox (Flexible Box Layout) is a CSS layout system used to arrange and align elements inside a container.

It makes it easier to create responsive layouts.

## 2. display: flex

Activates Flexbox on a container.

```css
.container {
    display: flex;
}
```

By default, child elements are arranged horizontally in a row.

## 3. justify-content

Controls alignment along the main axis.

| Value | Description |
|---|---|
| flex-start | Align items at the start |
| center | Align items at the center |
| flex-end | Align items at the end |
| space-between | Equal space between items |
| space-around | Space around items |
| space-evenly | Equal spacing everywhere |

Example:

```css
.container {
    display: flex;
    justify-content: center;
}
```

## 4. align-items

Controls alignment along the cross axis.

| Value | Description |
|---|---|
| stretch | Stretch items |
| flex-start | Align items at the start |
| center | Align items at the center |
| flex-end | Align items at the end |

Example:

```css
.container {
    display: flex;
    align-items: center;
}
```

## 5. flex-direction

Controls the direction of flex items.

| Value | Description |
|---|---|
| row | Horizontal direction |
| column | Vertical direction |
| row-reverse | Reverse horizontal direction |
| column-reverse | Reverse vertical direction |

Example:

```css
.container {
    display: flex;
    flex-direction: row;
}
```

## 6. flex-wrap

Controls whether flex items can move onto another line.

| Value | Description |
|---|---|
| nowrap | Items stay on one line |
| wrap | Items move to another line |
| wrap-reverse | Items wrap in reverse cross-axis direction |

Example:

```css
.container {
    display: flex;
    flex-wrap: wrap;
}
```

## 7. align-content

Controls the alignment and distribution of multiple flex lines.

Important: It requires multiple flex lines and available cross-axis space.

| Value | Description |
|---|---|
| flex-start | Lines at the start |
| center | Lines at the center |
| flex-end | Lines at the end |
| space-between | Space between lines |
| space-around | Space around lines |
| space-evenly | Equal spacing |
| stretch | Lines stretch to fill space |

Example:

```css
.container {
    display: flex;
    flex-wrap: wrap;
    align-content: center;
}
```

## 8. gap

Controls spacing between flex items.

### gap

```css
.container {
    gap: 20px;
}
```

### row-gap

Controls vertical spacing between rows.

```css
.container {
    row-gap: 20px;
}
```

### column-gap

Controls horizontal spacing between columns.

```css
.container {
    column-gap: 20px;
}
```

## 9. flex-flow

Shorthand property combining flex-direction and flex-wrap.

Instead of:

```css
.container {
    flex-direction: row;
    flex-wrap: wrap;
}
```

Write:

```css
.container {
    flex-flow: row wrap;
}
```

## 10. Main Axis and Cross Axis

With `flex-direction: row`:
- Main axis = Horizontal.
- Cross axis = Vertical.
- justify-content = Main axis alignment.
- align-items = Cross axis alignment.

With `flex-direction: column`:
- Main axis = Vertical.
- Cross axis = Horizontal.

## 11. Practical Example – Three Cards

```html
<div class="container">
    <div class="card">HTML</div>
    <div class="card">CSS</div>
    <div class="card">JavaScript</div>
</div>
```

```css
.container {
    display: flex;
    flex-flow: row wrap;
    justify-content: center;
    align-items: center;
    gap: 20px;
}

.card {
    width: 200px;
    height: 150px;
    padding: 10px;
    border: 2px solid black;
    border-radius: 10px;
}
```

## 12. Common Mistakes

1. Using Flexbox properties without `display: flex`.
2. Confusing justify-content with align-items.
3. Forgetting that flex-direction changes the main axis.
4. Expecting flex-wrap to work without enough space.
5. Using align-content with only one flex line.
6. Placing HTML elements outside the body.
7. Confusing row-gap with column-gap.

## 13. Interview Questions and Answers

**Q1. What is Flexbox?**

Flexbox is a CSS layout system used to arrange and align elements inside a container.

**Q2. What is display: flex?**

It activates Flexbox on a container.

**Q3. Difference between justify-content and align-items?**

justify-content aligns items along the main axis, while align-items aligns items along the cross axis.

**Q4. What is flex-direction?**

It controls the direction of flex items.

**Q5. What is flex-wrap?**

It allows flex items to move onto multiple lines.

**Q6. What is align-content?**

It controls the alignment and distribution of multiple flex lines.

**Q7. What is the difference between gap and row-gap?**

gap controls spacing in both directions, while row-gap controls spacing between rows.

**Q8. What is flex-flow?**

It is shorthand for flex-direction and flex-wrap.

## 14. Quick Revision Test

1. Which property activates Flexbox?
2. Which property controls horizontal alignment when flex-direction is row?
3. Which property controls vertical alignment when flex-direction is row?
4. What is the default flex-direction?
5. What does flex-wrap do?
6. What is the purpose of align-content?
7. Which property controls horizontal spacing between columns?
8. What two properties does flex-flow combine?

## 15. Summary

Today I learned:

- Flexbox basics.
- display: flex.
- justify-content.
- align-items.
- flex-direction.
- flex-wrap.
- align-content.
- gap, row-gap and column-gap.
- flex-flow.
- Main axis and cross axis.
- Creating card layouts using Flexbox.

**Day 09 completed – CSS Flexbox Basics.**