// Tasks:
// 1. Display the original array.
// 2. Add 95 using push().
// 3. Add 88 and 76 using one push().
// 4. Display the updated array.
// 5. Remove the last element using pop().
// 6. Store the removed element in a variable named removedMark.
// 7. Display the removed mark.
// 8. Display the final array.
// 9. Display the final array length.

let studentMarks = [65, 78, 89, 72, 90];

// Display the original array
console.log(`Original array: ${studentMarks}`);

// Add 95 using push()
studentMarks.push(95);
// Add 88 and 76 using one push()
studentMarks.push(88,76);
// Display the updated array
console.log(`Updated Array: ${studentMarks}`);


// Remove the last element using pop()
// Store the removed element in a variable named removedMark.
let removedMark = studentMarks.pop();

console.log(`Removed mark: ${removedMark}`);

// Display the final array
console.log(`Final Array: ${studentMarks}`);

//  Display the final array length
console.log(`Final Array Length: ${studentMarks.length}`)