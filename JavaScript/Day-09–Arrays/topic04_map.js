// tasks:
// 1. Display the original marks.
// 2. Use map() to add 5 bonus marks to every student.
// 3. Store the result in updatedMarks.
// 4. Display the updated marks.
// 5. Use map() again to multiply every original mark by 2.
// 6. Store the result in doubledMarks.
// 7. Display the doubled marks.
// 8. Display the original array again to verify it remains unchanged.

let studentMarks = [45, 60, 75, 80, 90];

// Display the original marks
console.log(`Original Array: ${studentMarks}`);

// Use map() to add 5 bonus marks to every student
// Store the result in updatedMarks
let updatedMarks = studentMarks.map((mark) => mark + 5);

// Display the updated marks
console.log(`Updated Marks: ${updatedMarks}`);

// Use map() again to multiply every original mark by 2 Store the result in doubledMarks
let doubledMarks = studentMarks.map((mark) => mark * 2);

// Display the doubled marks
console.log(`Doubled Marks: ${doubledMarks}`);

// Display the original array again to verify it remains unchanged
console.log(`Original Array: ${studentMarks}`);
