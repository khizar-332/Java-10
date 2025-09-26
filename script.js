// function checkEvenOdd() {
//   let num = prompt("Enter a number:");

//   num = Number(num);

//   if (num % 2 === 0) {
//     console.log("Even");
//   } else {
//     console.log("Odd");
//   }
// }

// checkEvenOdd();

// /-------------------------------Task2---------------------------------------------------/
// function square(n) {
//   return n * n;
// }
// console.log(square(2));
// console.log(square(7));
/*-------------------------------Task 3---------------------------------------------------*/
// function table() {
//   let n = prompt("Enter your Number");
//   n = Number(n);
//   for (let i = 1; i <= 10; i++) {
//     console.log(n + "X" + i + "=" + n * i);
//   }
// }
// table();


/*-------------------------------Task 4---------------------------------------------------*/
// function findmax() {
//   let a = prompt("enter your first number");
//   let b = prompt("enter your Second number");
//   a = Number(a);
//   b = Number(b);
//   if (a > b) {
//     console.log(a + " this is largest Number");
//     return a;
//   } else {
//     console.log(b + " Is the largest number");
//     return b;
//   }
// }
// findmax();

// /-------------------------------Task 5---------------------------------------------------/
function checknum() {
  let num = prompt("enter your Number");
  num = Number(num);
  if (num >= 0) {
    console.log("Positve");
  } else if (num <= 0) {
    console.log("Nagative");
  } else {
    console.log("Equal to 0");
  }
}
checknum();