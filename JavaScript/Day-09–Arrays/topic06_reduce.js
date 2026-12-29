// tasks:
// 1. Display the original marks.
// 2. Use reduce() to calculate the total marks.
// 3. Store the result in totalMarks.
// 4. Display the total marks.
// 5. Calculate the average marks using totalMarks / studentMarks.length.
// 6. Store the result in averageMarks.
// 7. Display the average marks.
// 8. Display the original array again to verify it remains unchanged.

let studentMarks = [75, 80, 65, 90, 85];
// Display the original marks
console.log(`Original Marks: ${studentMarks}`);

// Use reduce() to calculate the total marks Store the result in totalMarks.
let totalMarks = studentMarks.reduce((sum, mark) => sum + mark, 0);
// Display the total marks.
console.log(`Total Marks: ${totalMarks}`);

// Calculate the average marks using totalMarks / studentMarks.length, Store the result in averageMarks.
let averageMarks = totalMarks / studentMarks.length;

// Display the Average Marks
console.log(`Average Marks: ${averageMarks}`);

// Display the original marks again
console.log(`Original Marks: ${studentMarks}`);
