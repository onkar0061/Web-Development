# CSS Day 13 – Responsive Design

## Topics Covered
- Responsive Web Design
- Viewport Meta Tag
- CSS `max-width`
- Relative Units (`px`, `%`, `rem`, `em`, `vw`, `vh`)
- CSS Media Queries
- Responsive CSS Grid
- Desktop, Tablet, and Mobile Layouts

## Practical Project: Responsive Course Cards

Created a responsive course card layout containing:
- HTML
- CSS
- JavaScript
- Python

## Responsive Breakpoints

| Device | Screen Width | Layout |
|---|---|---|
| Desktop | Above 768px | 3 Columns |
| Tablet | 601px – 768px | 2 Columns |
| Mobile | 600px or below | 1 Column |

## CSS Concepts Practiced

### Viewport
```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

### Desktop Grid
```css
grid-template-columns: repeat(3, 1fr);
```

### Tablet Grid
```css
@media (max-width: 768px) {
    .container {
        grid-template-columns: repeat(2, 1fr);
    }
}
```

### Mobile Grid
```css
@media (max-width: 600px) {
    .container {
        grid-template-columns: 1fr;
    }
}
```

## Learning Outcomes
- Understand responsive web design.
- Use viewport meta tags.
- Understand maximum width and relative units.
- Create layouts using CSS Grid.
- Apply media queries for different screen sizes.
- Build mobile-friendly websites.

## Testing
Tested responsive layouts using Chrome Developer Tools.

## Status
**Day 13 – Completed**