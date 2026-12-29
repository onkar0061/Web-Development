// Part A – Basic Array Operations
// 1. Display the original marks.
// 2. Add 95 using push().
// 3. Remove the last mark using pop() and store it in removedLastMark.
// 4. Add 40 at the beginning using unshift().
// 5. Remove the first mark using shift() and store it in removedFirstMark.
// 6. Display both removed marks.
// 7. Display the updated marks.

let studentMarks = [45, 67, 89, 32, 76];
// Display the original marks
console.log(`Original Marks: ${studentMarks}`);
// Add 95 using push()
studentMarks.push(95);
// Remove the last mark using pop() and store it in removedLastMark
let removedLastMark = studentMarks.pop();
// Add 40 at the beginning using unshift()
studentMarks.unshift(40);
// Remove the first mark using shift() and store it in removedFirstMark
let removedFirstMark = studentMarks.shift();
// Display both removed marks
console.log(
  `Last Removed Mark: ${removedLastMark} And First Removed Mark: ${removedFirstMark}`
);

// Display the updated marks
console.log(`Updated Marks:${studentMarks}`);

// Part B – map()
// 8. Add 5 bonus marks to every student using map().
// 9. Store the result in bonusMarks.
// 10. Display bonusMarks.

let bonusMarks = studentMarks.map((mark) => mark + 5);
console.log(`Bonus Marks: ${bonusMarks}`);

// Part C – filter()
// 11. Find marks greater than or equal to 60 using filter().
// 12. Store the result in passedMarks.
// 13. Display passedMarks.

let passedMarks = studentMarks.filter((mark) => mark >= 60);
console.log(`Passed Marks:  ${passedMarks}`);

// Part D – reduce()
// 14. Calculate the total of bonusMarks using reduce().
// 15. Store the result in totalMarks.
// 16. Calculate the average using totalMarks / bonusMarks.length.
// 17. Store the result in averageMarks.
// 18. Display the total and average marks.

let totalMarks = bonusMarks.reduce((sum, mark) => sum + mark, 0);
console.log(`Total Marks: ${totalMarks}`);

let averageMarks = totalMarks / bonusMarks.length;
console.log(`Average Marks: ${averageMarks}`);

// original array
console.log(`Original Marks: ${studentMarks}`);
