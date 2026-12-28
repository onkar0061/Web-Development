function createCounter() {
  let count = 0;
  function increment() {
    count++;
    console.log(count);
  }
  return increment;
}
let counter = createCounter();
counter();
counter();
counter();
