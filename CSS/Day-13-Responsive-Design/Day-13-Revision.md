# CSS Day 13 – Responsive Design

## 1. What is Responsive Design?
Responsive web design means creating websites that automatically adjust their layout according to different screen sizes, such as desktop, tablet, and mobile.

## 2. Viewport Meta Tag
```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```
- `width=device-width`: Matches the page width to the device width.
- `initial-scale=1.0`: Sets the initial zoom level.

## 3. CSS max-width
Sets the maximum width an element can reach.

```css
.container {
    width: 90%;
    max-width: 1100px;
    margin: auto;
}
```

## 4. Relative Units

| Unit | Meaning |
|---|---|
| px | Fixed pixels |
| % | Relative to parent |
| rem | Relative to root font size |
| em | Relative to parent font size |
| vw | Viewport width |
| vh | Viewport height |

## 5. Media Queries
Media queries apply CSS depending on screen conditions.

Syntax:
```css
@media (max-width: 768px) {
    /* CSS rules */
}
```

## 6. Responsive Grid Example

Desktop:
```css
.container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
}
```

Tablet:
```css
@media (max-width: 768px) {
    .container {
        grid-template-columns: repeat(2, 1fr);
    }
}
```

Mobile:
```css
@media (max-width: 600px) {
    .container {
        grid-template-columns: 1fr;
    }
}
```

## 7. Common Mistakes
- Forgetting the viewport meta tag.
- Using fixed widths everywhere.
- Forgetting to test different screen sizes.
- Creating horizontal scrolling on mobile.
- Writing incorrect media query conditions.

## 8. Interview Questions

**Q1. What is responsive web design?**

A: A design approach that adjusts website layouts to different screen sizes.

**Q2. Why is the viewport meta tag important?**

A: It makes the page use the actual device width on mobile browsers.

**Q3. What is max-width?**

A: It specifies the maximum width an element can reach.

**Q4. What is a media query?**

A: A CSS technique used to apply styles based on screen conditions.

**Q5. What does 1fr mean in CSS Grid?**

A: One fraction of the available space in the grid container.

**Q6. Can multiple media queries apply simultaneously?**

A: Yes. When conditions overlap, the CSS cascade and specificity determine which declarations apply.

## 9. Quick Revision Test
1. What is responsive design?
2. Explain the viewport meta tag.
3. Difference between width and max-width?
4. What is the difference between px and rem?
5. What does max-width: 600px mean?
6. How do you create two equal Grid columns?
7. Why do we use media queries?

## 10. Summary
Today we learned:
- Responsive web design
- Viewport meta tag
- max-width
- Relative CSS units
- Media queries
- Responsive CSS Grid
- Mobile-friendly card layouts
