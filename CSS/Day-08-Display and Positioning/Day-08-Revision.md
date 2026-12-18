# Day 18 – Revision Notes: CSS Display and Positioning

## 1. Introduction

CSS Display and Positioning control how HTML elements appear on a webpage and where they are placed.

Today's topics:

1. Display: Block
2. Display: Inline
3. Display: Inline-Block
4. Position: Static
5. Position: Relative
6. Position: Absolute
7. Position: Fixed
8. Position: Sticky
9. Z-Index
10. Badge and Sticky Header

---

## 2. Display Properties

### A. Display: Block

**Definition:**

Block elements always start on a new line and normally occupy the full available width.

**Examples:** `div`, `p`, `h1`, `section`.

**Syntax:**

```css
.block-box {
    display: block;
    width: 200px;
    height: 60px;
    background-color: lightblue;
}
```

**Important points:**
- Starts on a new line.
- Takes full available width by default.
- Supports width and height.
- Supports margin and padding.

### B. Display: Inline

**Definition:**

Inline elements do not start on a new line and occupy only the space required by their content.

**Examples:** `span`, `a`, `strong`, `em`.

**Syntax:**

```css
.inline-box {
    display: inline;
    background-color: lightgreen;
    margin: 10px;
}
```

**Important points:**
- Appears in the same line.
- Width and height do not apply normally.
- Horizontal padding and margins work.
- Vertical padding can visually extend beyond the line box.

### C. Display: Inline-Block

**Definition:**

Inline-block combines the characteristics of inline and block elements.

**Syntax:**

```css
.inline-block-box {
    display: inline-block;
    width: 120px;
    height: 80px;
    background-color: violet;
    margin: 10px;
}
```

**Important points:**
- Appears in the same line.
- Supports width and height.
- Supports padding and margin.
- Useful for badges, buttons and small boxes.

---

## 3. CSS Positioning

### A. Position: Static

**Definition:**

Static is the default positioning of HTML elements.

```css
.static-box {
    position: static;
}
```

Important points:
- Follows normal document flow.
- Top, bottom, left and right do not reposition it.

### B. Position: Relative

**Definition:**

Relative positioning moves an element relative to its original position.

```css
.relative-box {
    position: relative;
    top: 20px;
    left: 20px;
}
```

Important points:
- Original space remains reserved.
- Can be moved using top, bottom, left and right.
- Commonly used as the positioning reference for absolute children.

### C. Position: Absolute

**Definition:**

Absolute positioning removes an element from normal document flow and positions it relative to its nearest positioned ancestor.

```css
.parent-box {
    position: relative;
    width: 300px;
    height: 200px;
}

.child-box {
    position: absolute;
    top: 10px;
    right: 10px;
}
```

Important points:
- Removed from normal document flow.
- Uses the nearest positioned ancestor as its reference.
- If no positioned ancestor exists, it is positioned relative to the initial containing block.

### D. Position: Fixed

**Definition:**

Fixed positioning keeps an element in the same viewport position while scrolling.

```css
.fixed-box {
    position: fixed;
    top: 0;
    right: 0;
    background-color: indianred;
}
```

Important points:
- Normally positioned relative to the viewport.
- Does not reserve normal document space.
- Useful for floating buttons and fixed navigation.
- Certain ancestor properties, such as transforms, can change its containing block.

### E. Position: Sticky

**Definition:**

Sticky positioning behaves like relative positioning until the element reaches a specified scrolling threshold.

```css
.sticky-box {
    position: sticky;
    top: 0;
    background-color: tomato;
    padding: 15px;
}
```

Important points:
- Scrolls normally at first.
- Sticks when reaching the specified threshold.
- Stays within its scroll container.
- Requires a suitable scrolling area to demonstrate its behaviour.

---

## 4. Z-Index

**Definition:**

The z-index property controls the stacking order of overlapping elements.

```css
.fixed-box {
    position: fixed;
    z-index: 200;
}

.sticky-box {
    position: sticky;
    z-index: 100;
}
```

Important points:
- Higher stacking levels generally appear above lower ones within the same stacking context.
- Z-index does not work independently of stacking contexts.
- Positioned elements can use z-index.

---

## 5. Important Differences

### Block vs Inline vs Inline-Block

| Feature | Block | Inline | Inline-Block |
|---|---|---|---|
| New line | Yes | No | No |
| Full width by default | Yes | No | No |
| Width and height | Yes | Not normally | Yes |
| Padding | Yes | Yes | Yes |
| Margin | Yes | Horizontal | Yes |

### Relative vs Absolute

| Relative | Absolute |
|---|---|
| Keeps original space | Removes original space |
| Moves from original position | Uses positioned ancestor |
| Remains in normal flow | Removed from normal flow |

### Fixed vs Sticky

| Fixed | Sticky |
|---|---|
| Fixed relative to viewport normally | Sticks within scroll container |
| Does not reserve normal space | Reserves normal space |
| Stays in position while scrolling | Sticks after reaching threshold |

---

## 6. Practical Examples

### Example 1: Creating a Badge

```html
<span class="badge">NEW</span>
```

```css
.badge {
    display: inline-block;
    background-color: green;
    color: white;
    padding: 5px 10px;
    border-radius: 5px;
    font-size: 12px;
}
```

### Example 2: Creating a Sticky Header

```html
<div class="sticky-box">
    My Sticky Header
</div>
```

```css
.sticky-box {
    position: sticky;
    top: 0;
    background-color: tomato;
    color: white;
    padding: 15px;
    text-align: center;
    z-index: 100;
}
```

### Example 3: Creating a Fixed Header

```html
<div class="fixed-box">
    My Fixed Header
</div>
```

```css
.fixed-box {
    position: fixed;
    top: 0;
    right: 0;
    background-color: indianred;
    color: white;
    z-index: 200;
}
```

---

## 7. Common Mistakes

1. Expecting width and height to work normally on inline elements.
2. Forgetting `position: relative` on the parent when using absolute positioning.
3. Expecting static elements to move using top and left.
4. Forgetting to specify a sticky threshold such as `top: 0`.
5. Forgetting that fixed elements can overlap other content.
6. Assuming a higher z-index always appears above everything.
7. Expecting sticky positioning to work without enough scrolling space.
8. Placing fixed and sticky headers at the same position and causing overlap.

---

## 8. Interview Questions and Answers

**Q1. What is the CSS display property?**

It controls how an HTML element is displayed on a webpage.

**Q2. What is the difference between block and inline?**

Block elements start on a new line and normally take the available width. Inline elements remain in the same line and take the required content width.

**Q3. What is inline-block?**

It allows an element to stay inline while supporting width and height.

**Q4. What is the default position value in CSS?**

Static.

**Q5. What is relative positioning?**

It moves an element relative to its original position while preserving its original space.

**Q6. What is absolute positioning?**

It positions an element relative to its nearest positioned ancestor and removes it from normal flow.

**Q7. What is fixed positioning?**

It positions an element relative to the viewport in the usual case and keeps it there while scrolling.

**Q8. What is sticky positioning?**

It allows an element to scroll normally and then stick at a specified position.

**Q9. What is z-index?**

It controls the stacking order of overlapping elements within stacking contexts.

**Q10. What is the difference between fixed and sticky?**

Fixed elements remain at a fixed viewport position. Sticky elements scroll normally until they reach a specified threshold.

**Q11. Can we use absolute positioning without a relative parent?**

Yes. It uses the nearest positioned ancestor. If none exists, it uses the initial containing block.

**Q12. Why do we use inline-block for badges?**

Because badges can remain inline while supporting padding, width and height.

---

## 9. Quick Revision Test

Try answering without looking at the notes.

1. Which display property starts on a new line?
2. Which display property supports width and height while remaining inline?
3. What is the default CSS position?
4. Which position preserves the original space?
5. Which position removes an element from normal document flow?
6. Which position remains fixed while scrolling?
7. Which position sticks after reaching a specified threshold?
8. Which property controls stacking order?
9. Why do we use position relative on a parent?
10. Which display property is useful for creating badges?

### Answers

1. Block
2. Inline-block
3. Static
4. Relative
5. Absolute
6. Fixed
7. Sticky
8. Z-index
9. To provide a positioning reference for absolute children.
10. Inline-block

---

## 10. Summary

Today I learned:

- Block, inline and inline-block display properties.
- Static, relative, absolute, fixed and sticky positioning.
- Z-index and stacking order.
- Creating a NEW badge.
- Creating fixed and sticky headers.
- Differences between all CSS positioning methods.

**Day 18 Completed – CSS Display and Positioning.**