# CSS Day 3 – Fonts and Text (Revision Notes)

## 1. Topics Covered

1. `font-family`
2. `font-size`
3. `line-height`
4. `text-align`

---

## 2. font-family

### Definition
The `font-family` property specifies the font style used to display text.

### Syntax
```css
selector {
    font-family: Arial, sans-serif;
}
```

### Example
```css
body {
    font-family: Verdana, sans-serif;
}

h1 {
    font-family: Georgia, serif;
}
```

### Common Font Families

| Font | Description |
|---|---|
| Arial | Simple and clean |
| Georgia | Traditional serif font |
| Verdana | Easy-to-read font |
| Times New Roman | Traditional font |
| Courier New | Monospace font |

### Important Point
Always provide a generic fallback font.

---

## 3. font-size

### Definition
The `font-size` property controls the size of text.

### Syntax
```css
selector {
    font-size: 18px;
}
```

### Example
```css
h1 {
    font-size: 36px;
}

p {
    font-size: 18px;
}
```

### Common Units

| Unit | Meaning |
|---|---|
| px | Pixels |
| em | Relative to parent font size |
| rem | Relative to root font size |
| % | Percentage of parent font size |

### Important Point
Use appropriate font sizes to create a clear visual hierarchy.

---

## 4. line-height

### Definition
The `line-height` property controls the vertical spacing between lines of text.

### Syntax
```css
selector {
    line-height: 1.5;
}
```

### Example
```css
p {
    font-size: 18px;
    line-height: 1.8;
}
```

### Common Values

- `1` – Compact line spacing.
- `1.5` – Comfortable line spacing.
- `1.8` – More spacious line spacing.
- `2` – Double line spacing.

### Important Point
A higher line-height generally improves readability in long paragraphs.

---

## 5. text-align

### Definition
The `text-align` property controls the horizontal alignment of text.

### Syntax
```css
selector {
    text-align: center;
}
```

### Common Values

| Value | Description |
|---|---|
| left | Aligns text to the left |
| right | Aligns text to the right |
| center | Aligns text to the center |
| justify | Distributes text evenly across the line |

### Example
```css
h1 {
    text-align: center;
}

p {
    text-align: justify;
}
```

---

## 6. Responsive Article Width

### max-width

Controls the maximum width an element can occupy.

```css
article {
    max-width: 800px;
}
```

### width

Sets the element's width.

```css
article {
    width: 90%;
}
```

### margin: auto

Automatically distributes the available horizontal space around a block element with a constrained width, centering it.

```css
article {
    max-width: 800px;
    width: 90%;
    margin: auto;
}
```

---

## 7. Complete Practical Example

### HTML
```html
<article>
    <h1>Importance of Technology</h1>

    <p>
        Technology plays an important role in our daily lives.
        It helps people communicate and learn new skills.
    </p>

    <h2>Benefits of Technology</h2>

    <p>
        Technology makes education more accessible
        and interesting.
    </p>
</article>
```

### CSS
```css
body {
    max-width: 800px;
    width: 90%;
    margin: auto;
    line-height: 1.5;
    font-size: 16px;
    font-family: Verdana, sans-serif;
}

h1 {
    text-align: center;
    font-size: 36px;
    font-family: Georgia, serif;
}

h2 {
    font-size: 24px;
    font-family: Georgia, serif;
}

p {
    text-align: justify;
    font-size: 18px;
    line-height: 1.8;
    font-family: Arial, sans-serif;
}
```

---

## 8. Common Mistakes

1. Forgetting to include a fallback font.
2. Using extremely small font sizes.
3. Setting line-height too low, making paragraphs difficult to read.
4. Confusing `text-align` with vertical alignment.
5. Forgetting to link the external CSS file.
6. Using `width: 800px` without considering smaller screens.
7. Using the same font size for every heading.

---

## 9. Interview Questions and Answers

**Q1. What is typography in CSS?**

Typography refers to styling and arranging text to improve readability and appearance.

**Q2. What is font-family?**

It specifies the font used to display text.

**Q3. What is font-size?**

It controls the size of text.

**Q4. What is line-height?**

It controls the vertical distance between lines of text.

**Q5. What is text-align?**

It controls the horizontal alignment of text.

**Q6. What is the difference between serif and sans-serif?**

- Serif fonts have small decorative strokes at the ends of characters.
- Sans-serif fonts do not have these decorative strokes.

**Q7. What does text-align: justify do?**

It distributes text so that both the left and right edges are generally aligned.

**Q8. What is the difference between px and rem?**

- px is an absolute CSS length unit.
- rem is relative to the root element's font size.

**Q9. Why do we use line-height?**

To improve readability by controlling the spacing between lines.

**Q10. Why do we use margin: auto?**

To center a block element horizontally when it has an appropriate constrained width.

---

## 10. Quick Revision Test

1. Which CSS property changes the font style?
2. Which property controls text size?
3. What does line-height: 1.5 mean?
4. Which property centers a heading?
5. What is the difference between serif and sans-serif?
6. Which value distributes paragraph text evenly?
7. What is the purpose of max-width?
8. What does margin: auto do when used with a constrained-width block element?

---

## 11. Summary

| Property | Purpose |
|---|---|
| font-family | Changes font style |
| font-size | Changes text size |
| line-height | Controls line spacing |
| text-align | Controls horizontal alignment |
| max-width | Sets maximum element width |
| margin: auto | Centers a constrained-width block horizontally |

### Day 3 Status: COMPLETED

Successfully learned CSS typography and created an article webpage using font styling, text alignment, line spacing, and responsive width.