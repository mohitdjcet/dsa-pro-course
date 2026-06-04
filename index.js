//Input : 45678 % /
//Output->5

// let num = 45678;
// let count = 0;

// while (num > 0){
//     num = Math.floor(num/10);
//     count++;
// }

// console.log(count);


//Input: 1234
//Out: 4321
// lastDigit = num % 10;
// rev = rev*10 + lastDigit
// num = num /10

// let num = 121;
// let original = num;
// let rev = 0;

// while(num > 0){
//     let lastDigit = num % 10;
//     rev = rev *10 +lastDigit;
//     num = Math.floor(num/10);
// }
// if( original === rev){
//     console.log("P");
// }else{
//     console.log("NP"); 
// }
// // console.log(rev);

//GCD- gREATER common Divior
// Number: 12 ,18
// CD: 1,2,3,6
//GCD:6

//LCM-Least Common Muliplier
//Muliply of 12: 12,24,36
//Muliple of 18: 18,36
//LCM :36

//Euclieran Alogoritm
// GCD(a,b)=GCD(b,a%b) b= 0 na ho jye

let x = 12;
let y = 18;
//GCD lOGIC
let a = x;
let b = y;
while(b !== 0){
    let rem = a%b;
    a= b;
    b = rem;
}
// console.log("GCD IS", a);
let gcd = a;
let lcm = (x*y)/gcd;
console.log(lcm);


// LCM(A,B)= (A*B)/gcd(a,b)