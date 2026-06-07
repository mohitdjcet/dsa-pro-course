// // Input : ["h","e","l","l","o"]
// //Output : "olleh"

// let str = "hello";
// let strArr = str.split("")
// // console.log(strArr);
// let start = 0;
// let end = strArr.length -1;

// while(start < end){
//     let temp = strArr[start];
//     strArr[start]= strArr[end];
//     strArr[end]= temp;

//     start++;
//     end--;
// }
// console.log((strArr.join("")));


//Input : [1,2,3,4]
//Input: [4,8,10,20]

// let arr = [4,8,10,20];
// let largest = -Infinity;
// let secLargest = -Infinity;

// for(let i = 0; i< arr.length; i++){
//     if(arr[i]> largest){
//         secLargest = largest;
//         largest = arr[i];
//     } else if(arr[i]> secLargest && arr[i] !== largest){
//         secLargest = arr[i]
//     }
// }
// if(secLargest === -Infinity){
//     console.log("No second Larget element");
// } else {
//     console.log("2ND largenst", secLargest); 
// }

//Input : [1,2,2,3,3,4,4,5]

let arr = [1,2,2,3,3,4,4,5];
// let uniqArr = [...new Set(arr)];
// console.log(uniqArr);

let uniqArr = [];

for(let i =0; i< arr.length; i++){
    if(!uniqArr.includes(arr[i])){
        uniqArr.push(arr[i])
    }
}
console.log(uniqArr); 

