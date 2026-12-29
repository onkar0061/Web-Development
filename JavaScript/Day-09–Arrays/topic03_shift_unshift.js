// 1. Display the original array.
// 2. Remove the first element using shift().
// 3. Store the removed element in removedMark.
// 4. Display the removed mark.
// 5. Display the updated array.
// 6. Add 50 at the beginning using unshift().
// 7. Add 95 and 85 at the beginning using one unshift().
// 8. Display the final array.
// 9. Display the final array length.


let studentMarks = [65, 78, 89, 72, 90];
// Display the original array.
console.log(`Original Array: ${studentMarks}`);

// Remove the first element using shift()
// Store the removed element in removedMark
let removedMark = studentMarks.shift();
// Display the removed mark
console.log(`Removed Mark: ${removedMark}`);

// Display the updated array
console.log(`Updated Array: ${studentMarks}`);

// Add 50 at the beginning using unshift()
studentMarks.unshift(50);
// Add 95 and 85 at the beginning using one unshift()
studentMarks.unshift(95,85);
// Display the Final Array
console.log(`Final Array: ${studentMarks}`);

// Display the final array length
console.log(`Final Array Length: ${studentMarks.length}`);






