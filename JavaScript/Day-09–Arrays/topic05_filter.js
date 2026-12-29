// tasks:
// 1. Display the original marks.
// 2. Use filter() to find marks greater than or equal to 40.
// 3. Store the result in passedMarks.
// 4. Display the passed marks.
// 5. Use filter() to find marks below 40.
// 6. Store the result in failedMarks.
// 7. Display the failed marks.
// 8. Use filter() to find marks greater than or equal to 60.
// 9. Store the result in highMarks.
// 10. Display the high marks.
// 11. Display the original array again.

let studentMarks = [35, 45, 60, 25, 80, 30, 90, 55];
// Display the original marks
console.log(`Original Marks: ${studentMarks}`);

// Use filter() to find marks greater than or equal to 40 Store the result in passedMarks
let passedMarks = studentMarks.filter((mark) => mark >= 40);
// Display Passed Marks
console.log(`Passed Marks: ${passedMarks}`);

// Use filter() to find marks below 40  Store the result in failedMarks.
let failedMarks = studentMarks.filter((mark) => mark < 40);
// Display Failed Marks
console.log(`Failed Marks:${failedMarks}`);

// Use filter() to find marks greater than or equal to 60 Store the result in highMarks
let highMarks = studentMarks.filter((mark) => mark >= 60);
// Display high Marks
console.log(`High Marks: ${highMarks}`);

// Display original array again
console.log(`Original Marks: ${studentMarks}`);
