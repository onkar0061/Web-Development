# CSS Day 7 – Specificity, Cascade and Inheritance

## 1. CSS Cascade

**Definition:** The CSS Cascade determines which CSS rule is applied when multiple declarations target the same element.

Example:

```css
p {
    color: red;
}

p {
    color: blue;
}
```

**Output:** Blue.

**Reason:** Both selectors have equal specificity and importance. The last declaration wins.

## 2. CSS Specificity

**Definition:** Specificity determines which CSS selector has higher priority when multiple selectors target the same element.

### Specificity Priority

| Selector | Specificity |
|---|---|
| Inline CSS | 1-0-0-0 |
| ID selector | 0-1-0-0 |
| Class selector | 0-0-1-0 |
| Attribute selector | 0-0-1-0 |
| Pseudo-class | 0-0-1-0 |
| Element selector | 0-0-0-1 |
| Pseudo-element | 0-0-0-1 |

Note: These are specificity columns, not ordinary decimal numbers.

Example:

```css
h1 {
    color: green;
}

.heading {
    color: blue;
}

#main-heading {
    color: purple;
}
```

**Output:** Purple.

Reason: The ID selector has higher specificity than the class and element selectors.

## 3. CSS Inheritance

**Definition:** Inheritance allows certain CSS properties to pass automatically from parent elements to child elements.

Example:

```css
.container {
    color: brown;
    font-family: Arial, sans-serif;
}
```

The child elements inherit the text color and font family unless another declaration overrides them.

### Common Inherited Properties

- color
- font-family
- font-size
- font-weight
- line-height
- text-align

### Common Non-Inherited Properties

- margin
- padding
- border
- background
- width
- height

Important: A directly specified value on a child normally overrides an inherited value.

## 4. !important

**Definition:** The `!important` declaration gives a CSS declaration higher importance in the cascade.

Example:

```css
p {
    color: red !important;
}

p {
    color: blue;
}
```

**Output:** Red.

Reason: The important declaration wins over the normal declaration.

Avoid unnecessary use of `!important`.

## 5. Special Inheritance Values

### inherit
Uses the parent's computed value.

```css
p {
    color: inherit;
}
```

### initial
Uses the property's initial value.

```css
p {
    color: initial;
}
```

### unset
Acts like `inherit` for inherited properties and `initial` for non-inherited properties.

```css
p {
    color: unset;
}
```

## 6. Common Mistakes

1. Assuming the first CSS rule always wins.
2. Thinking class selectors have higher priority than ID selectors.
3. Assuming every CSS property is inherited.
4. Forgetting that directly applied styles override inherited values.
5. Using `!important` unnecessarily.
6. Confusing source order with specificity.

## 7. Interview Questions and Answers

**Q1. What is CSS specificity?**

Answer: Specificity determines which CSS selector has higher priority when multiple selectors target the same element.

**Q2. Which selector has the highest specificity: element, class or ID?**

Answer: ID selector.

**Q3. What is CSS inheritance?**

Answer: Inheritance allows certain CSS properties to pass from parent elements to child elements.

**Q4. Which CSS rule wins when specificity is equal?**

Answer: The later declaration wins when other cascade factors are equal.

**Q5. What does !important do?**

Answer: It gives a declaration higher importance in the CSS cascade.

**Q6. Is margin inherited by default?**

Answer: No. Margin is not inherited by default.

**Q7. What is the difference between inherit and initial?**

Answer:
- `inherit` takes the parent's computed value.
- `initial` uses the property's initial value.

## 8. Quick Revision Test

1. Which selector has higher specificity: `.box` or `#box`?
2. What happens when two declarations have equal specificity?
3. Is font-family inherited?
4. Is padding inherited?
5. What does `!important` do?
6. What is the purpose of `inherit`?
7. Why does a directly specified paragraph color override its parent's color?

## 9. Summary

Today I learned:

- CSS Cascade
- CSS Specificity
- CSS Inheritance
- `!important`
- `inherit`, `initial` and `unset`
- Resolving conflicting CSS rules

**Day 7 Status: Completed**