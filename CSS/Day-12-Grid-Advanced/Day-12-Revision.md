# Day 12 – CSS Grid Advanced: Revision Notes

## 1. CSS Grid Advanced

CSS Grid is a two-dimensional layout system that allows us to arrange elements into rows and columns.

## 2. grid-area

The `grid-area` property positions an element using four grid line values.

### Syntax
```css
.item {
    grid-area: row-start / column-start / row-end / column-end;
}
```

### Example
```css
.item1 {
    grid-area: 1 / 1 / 3 / 3;
}
```

This item occupies two rows and two columns.

## 3. Grid Column Span

`grid-column: span 2` makes an item occupy two columns.

```css
.item1 {
    grid-column: span 2;
}
```

## 4. Grid Row Span

`grid-row: span 2` makes an item occupy two rows.

```css
.item2 {
    grid-row: span 2;
}
```

## 5. repeat()

The `repeat()` function avoids writing the same grid track definition multiple times.

### Example
```css
grid-template-columns: repeat(3, 1fr);
```

Creates three equal columns.

## 6. minmax()

The `minmax()` function defines the minimum and maximum size of a grid track.

### Syntax
```css
minmax(minimum, maximum)
```

### Example
```css
grid-template-columns: repeat(3, minmax(200px, 1fr));
```

- Minimum size: 200px
- Maximum size: 1fr

## 7. auto-fit

`auto-fit` automatically fits as many columns as possible into the available space.

### Example
```css
grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
```

Useful for responsive layouts.

## 8. Responsive CSS Grid

Media queries allow us to change grid layouts depending on screen size.

### Example
```css
@media (max-width: 600px) {
    .photo1,
    .photo2 {
        grid-column: span 1;
        grid-row: span 1;
    }
}
```

## 9. Important Syntax Summary

| Property | Purpose |
|---|---|
| display: grid | Enables CSS Grid |
| grid-area | Positions grid items |
| grid-column | Controls column placement |
| grid-row | Controls row placement |
| span | Makes items occupy multiple tracks |
| repeat() | Repeats grid tracks |
| auto-fit | Automatically fits columns |
| minmax() | Sets minimum and maximum sizes |
| gap | Adds spacing between grid items |

## 10. Common Mistakes

1. Forgetting to set `display: grid`.
2. Using incorrect grid line numbers.
3. Confusing rows and columns.
4. Forgetting that `span 2` occupies two tracks.
5. Using fixed column widths without considering smaller screens.
6. Forgetting to connect the CSS file to HTML.

## 11. Interview Questions and Answers

**Q1. What is CSS Grid?**

CSS Grid is a two-dimensional layout system used to arrange elements in rows and columns.

**Q2. What is grid-area?**

It positions a grid item using row and column start and end lines.

**Q3. What does span do?**

It allows a grid item to occupy multiple rows or columns.

**Q4. What is minmax()?**

It defines the minimum and maximum size of a grid track.

**Q5. What is auto-fit?**

It automatically fits available grid columns into the container.

**Q6. What is repeat()?**

It repeats a specified grid track definition.

**Q7. Why do we use media queries?**

To adjust layouts for different screen sizes.

**Q8. What is the difference between auto-fit and auto-fill?**

- `auto-fit` collapses unused tracks so existing tracks can expand.
- `auto-fill` preserves empty tracks in the grid.

## 12. Quick Revision Test

1. Which property enables CSS Grid?
2. What does `grid-column: span 2` do?
3. What are the four values of grid-area?
4. What is the purpose of minmax()?
5. What does auto-fit do?
6. Which function repeats grid columns?
7. How do you make a grid responsive?
8. What is the difference between auto-fit and auto-fill?

## 13. Summary

Today I learned advanced CSS Grid properties, including grid-area, span, repeat(), auto-fit, and minmax().

I also completed a responsive Photo Gallery Grid project using HTML and CSS.
