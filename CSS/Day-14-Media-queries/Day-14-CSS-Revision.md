# CSS Day 14 – Revision Notes

## 1. What are Media Queries?

Media Queries allow us to apply CSS styles depending on screen size or device characteristics.

They are mainly used to create responsive websites.

**Syntax:**

```css
@media (max-width: 768px) {
    /* CSS rules */
}
```

## 2. Breakpoints

Breakpoints are screen widths at which website layouts change.

| Device | Breakpoint |
|---|---|
| Mobile | 767px and below |
| Tablet | 768px – 1023px |
| Desktop | 1024px and above |

These are common example breakpoints, not fixed device standards.

## 3. min-width vs max-width

### min-width

Minimum width means the specified width or greater.

```css
@media (min-width: 768px) {
    body {
        background-color: lightblue;
    }
}
```

Applies at 768px and above.

### max-width

Maximum width means the specified width or smaller.

```css
@media (max-width: 767px) {
    body {
        background-color: lightpink;
    }
}
```

Applies at 767px and below.

**Remember:**
- min = Minimum width and above.
- max = Maximum width and below.

## 4. Viewport Meta Tag

Used inside the HTML head section.

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

It helps browsers display websites correctly on mobile devices.

## 5. Important CSS Properties

### display: flex

Creates a Flexbox container.

```css
.container {
    display: flex;
}
```

### flex-direction

Controls the direction of flex items.

```css
flex-direction: row;
```
Places items horizontally.

```css
flex-direction: column;
```
Places items vertically.

### flex-wrap

Allows items to move to another row.

```css
flex-wrap: wrap;
```

### gap

Adds spacing between flex items.

```css
gap: 20px;
```

## 6. Responsive Media Query Examples

### Mobile – One Card Per Row

```css
@media (max-width: 767px) {
    .container {
        flex-direction: column;
    }

    .card {
        width: 100%;
    }
}
```

### Tablet – Two Cards Per Row

```css
@media (min-width: 768px) and (max-width: 1023px) {
    .container {
        flex-wrap: wrap;
    }

    .card {
        width: 45%;
    }
}
```

### Desktop – Four Cards Per Row

```css
@media (min-width: 1024px) {
    .container {
        flex-direction: row;
        flex-wrap: nowrap;
    }

    .card {
        width: 23%;
    }
}
```

## 7. Common Mistakes

1. Forgetting the viewport meta tag.
2. Using card widths that are too large.
3. Forgetting flex-wrap.
4. Overlapping media query conditions.
5. Using incorrect box-shadow syntax.

Correct box-shadow example:

```css
box-shadow: 2px 4px 10px rgba(0, 0, 0, 0.3);
```

## 8. Interview Questions and Answers

**Q1. What are Media Queries?**

Media Queries apply CSS styles based on specified device or viewport conditions.

**Q2. Why do we use @media?**

To create responsive website layouts.

**Q3. What is a breakpoint?**

A screen width at which the website layout changes.

**Q4. Difference between min-width and max-width?**

min-width applies at the specified width and above.

max-width applies at the specified width and below.

**Q5. Why do we use the viewport meta tag?**

To help mobile browsers use the device's viewport width.

**Q6. What does flex-wrap do?**

It allows flex items to move onto another row when there is insufficient space.

## 9. Quick Revision Test

1. What is a Media Query?
2. What does @media do?
3. What does min-width: 768px mean?
4. What does max-width: 767px mean?
5. Which property stacks cards vertically?
6. What is the purpose of flex-wrap?
7. What is a breakpoint?
8. Why do we use the viewport meta tag?

## 10. Summary

- Media Queries create responsive websites.
- min-width means minimum width and above.
- max-width means maximum width and below.
- flex-direction controls item direction.
- flex-wrap allows items to move to another row.
- Responsive layouts should be tested at multiple screen widths.

**Day 14 Completed – Media Queries.**