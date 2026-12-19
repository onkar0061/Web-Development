# CSS Day 10 – Advanced Flexbox Revision

## 1. Flex Wrap

The `flex-wrap` property controls whether flex items stay on one line or move to another line when there isn't enough space.

### Syntax

```css
.container {
    display: flex;
    flex-wrap: wrap;
}
```

### Values

| Value | Meaning |
|---|---|
| `nowrap` | All items stay on one line (default). |
| `wrap` | Items move to the next line when necessary. |
| `wrap-reverse` | Items wrap in the reverse cross-axis direction. |

### Example

```css
.container {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
}
```

## 2. Flex Grow

The `flex-grow` property controls how much a flex item can grow to occupy available space inside its flex container.

### Syntax

```css
.item {
    flex-grow: 1;
}
```

### Example

```css
.box-a {
    flex-grow: 2;
}

.box-b {
    flex-grow: 3;
}

.box-c {
    flex-grow: 1;
}
```

The available extra space is distributed in the ratio 2:3:1.

**Important:** `flex-grow` distributes extra space; it does not directly set an item's width.

## 3. Gap

The `gap` property creates spacing between flex items.

### Syntax

```css
.container {
    display: flex;
    gap: 20px;
}
```

### Related properties

```css
.container {
    row-gap: 10px;
    column-gap: 20px;
}
```

- `gap`: Sets both row and column gaps.
- `row-gap`: Sets spacing between rows.
- `column-gap`: Sets spacing between columns.

## 4. Responsive Design

Responsive design makes a website adapt to different screen sizes, including desktops, tablets, and mobile phones.

CSS media queries allow us to apply styles based on screen conditions.

### Syntax

```css
@media (max-width: 768px) {
    .container {
        flex-direction: column;
    }
}
```

Here, the styles apply when the viewport width is 768px or less.

## 5. Responsive Navbar

A responsive navbar changes its layout depending on the screen width.

### HTML Structure

```html
<nav class="navbar">
    <div class="logo">Onkar.dev</div>

    <ul class="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#services">Services</a></li>
    </ul>

    <div class="nav-button">
        <button>Login</button>
    </div>
</nav>
```

### Desktop CSS

```css
.navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px 40px;
}

.nav-links {
    display: flex;
    gap: 30px;
    list-style: none;
}
```

### Mobile CSS

```css
@media (max-width: 768px) {
    .navbar {
        flex-direction: column;
        gap: 20px;
    }

    .nav-links {
        flex-direction: column;
        align-items: center;
        gap: 15px;
    }
}
```

## 6. Common Mistakes

1. Forgetting `display: flex` before using Flexbox properties.
2. Confusing `justify-content` with `align-items`.
3. Forgetting to use `flex-wrap: wrap` when items need to move onto another line.
4. Using `flex-grow` without understanding available extra space.
5. Writing a media query with incorrect syntax.
6. Forgetting the viewport meta tag in HTML.
7. Using an incorrect CSS file path in the HTML link element.

## 7. Interview Questions and Answers

**Q1. What is `flex-wrap`?**

It controls whether flex items remain on one line or wrap onto multiple lines.

**Q2. What is the default value of `flex-wrap`?**

`nowrap`.

**Q3. What is `flex-grow`?**

It determines how much a flex item can grow relative to other flex items when extra space is available.

**Q4. What is the difference between `gap` and `margin`?**

`gap` creates spacing between items in a layout container, while `margin` creates space around an individual element.

**Q5. What is a media query?**

A CSS feature that applies styles based on conditions such as viewport width.

**Q6. What is responsive design?**

A design approach that makes websites adapt to different screen sizes and devices.

**Q7. What is the purpose of `flex-direction: column`?**

It arranges flex items vertically instead of horizontally.

**Q8. What is the purpose of the viewport meta tag?**

It helps browsers display pages at the correct width and scale on mobile devices.

## 8. Quick Revision Test

1. What is the default value of `flex-wrap`?
2. Which property distributes extra available space among flex items?
3. Which property creates spacing between flex items?
4. What is the difference between `row-gap` and `column-gap`?
5. What does `flex-direction: column` do?
6. What is the purpose of `@media`?
7. What happens when the viewport width becomes 600px with `@media (max-width: 768px)`?
8. Which HTML meta tag helps make a website responsive?

## 9. Summary

In Day 10, I learned advanced Flexbox concepts and practiced building a responsive navigation bar.

I can now use:

- `flex-wrap`
- `flex-grow`
- `gap`
- `row-gap`
- `column-gap`
- CSS media queries
- Responsive Flexbox layouts

**Day 10 – Completed.**