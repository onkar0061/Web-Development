console.log("Table OF 5:")
for(let i =1; i<=10; i++){
    console.log(`5 x ${i} = ${i * 5}`);
}

console.log("\nTable OF 7:")
let i = 1;
while(i<=10){
    console.log(`7 x ${i} = ${i * 7}`);
    i++
}

console.log("\nTable OF 1 TO 10:")

let tables = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

for(let num of tables){
    console.log(`\nTable OF ${num}:`);

    for(let i =1; i<=10; i++){
        console.log(`${num} x ${i} = ${num * i}`);
    }
}
