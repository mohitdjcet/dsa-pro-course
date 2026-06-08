// let name= "javascript"

// console.log(name.includes("java"));

// let a = "Hello";
// let b = "World"

// console.log(a === b);

// "listen" = "silent"

// function inAnagram(s,t){
//     s= s.toLowercase().replace(/\s+/g,"");
//     t= t.toLowercase().replace(/\s+/g,"");

//     if(s.length !== t.length) return false;

//     let freq = {};

//     for( let ch of s){
//         freq[ch]= (freq[ch] || 0)+1;
//     }
//     for( let ch of t){
//         if(!freq[ch]) return false;
//         freq[ch]--
//     }
//     return true
// }
// console.log(inAnagram("listen","silent"));


function isAna(s,t){
    // s = s.toLowercase().replace(/\s+/g,"");
    // t = t.toLowercase().replace(/\s+/g,"");

    return s.split("").sort().join("") === t.split("").sort().join("")
}
console.log(isAna("listen","silent"));