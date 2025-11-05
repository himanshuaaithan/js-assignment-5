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

// 16. Print numbers between two user inputs
// Input start and end using prompt() → print all between.

// 17. Print only first 3 odd numbers from 1 to 20
// Use loop. Stop with break after 3 odd prints.

// 18. Ask user 5 numbers. Count how many are positive
// Use loop + condition + counter.

// 19. ATM Simulator – Allow 3 withdrawals
// Start with ₹1000 balance. Ask withdrawal amount 3 times.
// If enough balance → deduct
// Else → print “Insufficient balance”