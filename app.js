// Level 2 – Slightly Tougher but Logical
// 11. Allow only 3 attempts to enter correct password
// If user gets it right early, stop. If not → “Account locked”


// let attempts =0;
// let password ="444"
// let left_attemts =3

// let pass = prompt(`password bato you have ${left_attemts} attemts`)
// attempts++
// left_attemts--

// while(pass!==password && attempts<3){
//      pass = prompt(`password btao you have ${left_attemts} attemts left`)
//      attempts++
//      left_attemts--
// }

// if(attempts===3){
//     console.error("account loacked")
// } else{
//     console.log("done")
// }



// 12. Ask user for words until they type “stop”. Count how many times they typed “yes”
// Loop until "stop" is typed. Count "yes".

// let counnt =0;
// let ask = prompt("counnt yes")
// while(ask!=="stop"){
//     if(ask==="yes"){
//     counnt++
// } 
//     ask = prompt("counnt yes")
// }
// console.log(counnt)



// 13. Print numbers divisible by 7 from 1 to 50
// Use modulo % and loop.

// for(let i=1; i<=70; i++){
//   if(i%7===0){
//     console.log(i)
//   }
// }

// 14. Sum of all odd numbers from 1 to 30
// Add only odd numbers. Print final sum.
// let sum = 0
// for(let i=1; i<=30; i++){
//     if(i%2!==0){
//         sum=sum+i;
//     }
// }
// console.log(sum)



// 15. Keep asking number until user enters an even number
// Use while loop. Stop only if input is even.

// let num = +prompt("no bto")

// while(num%2!==0){
//     num = +prompt("no bto")   
// }
// console.log(`your num ${num} is even num`)


// 16. Print numbers between two user inputs
// Input start and end using prompt() → print all between.
// let start = +prompt(" start no bato")
// let end =+prompt("last no btao")

// for(let i=start; i<end; i++){
//     console.log(i)
// }


// 17. Print only first 3 odd numbers from 1 to 20
// Use loop. Stop with break after 3 odd prints.

// let counnt = 0;
// for (let i = 1; i < 20; i++) {
  
//     if (i % 2 !== 0 && counnt<3) {
//          counnt++
//         console.log(i)
//     } 
// }



// 18. Ask user 5 numbers. Count how many are positive
// Use loop + condition + counter.


// let counter =0 
// for(let i =1; i<=5; i++){
//     num = +prompt("no do ")
//     if(num>0){
//         counter++
//     }
// }
// console.log(` you type ${counter} times positive num`)



// 19. ATM Simulator – Allow 3 withdrawals
// Start with ₹1000 balance. Ask withdrawal amount 3 times.
// If enough balance → deduct
// Else → print “Insufficient balance”


// let balance = 1000;

// let flag = false;
// let counter = 0;

// while (balance > 0 && counter < 3) {
//     let withdraw = +prompt(`Your balance is ${balance}. Withdraw in 3 times`);
//     counter++;

//     if (withdraw <= balance) {
//         balance -= withdraw;
//     } else {
//         flag = true;
//         break;
//     }
// }

// if (flag === true) {
//     console.log(`Itne to paise hi nahi hain bhai`);
// }
