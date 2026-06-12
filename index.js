//Hash Map
// //Input: "banana"
// //Out: {b:1,a:3,n:2}

// function charFreq(str){
//     let freq= {};

//     for(let ch of str){
//         freq[ch]= (freq[ch] || 0)+1;
//     }
//     return freq
// }
// console.log(charFreq("banana"));


//Sliding window Technique

//arr = [2,1,5,1,3,2]
//k=3

//Out Max sum = 9

// function maxSubArr(arr,k){
//     let windowSum = 0;
//     let maxsum = 0;

//     for(let i = 0; i< k; i++){
//         windowSum += arr[i]
//     }

//     for(let i = k; i<arr.length; i++){
//         windowSum += arr[i]; //add next element
//         windowSum -= arr[i-k]; //remove left element
//         maxsum = Math.max(maxsum, windowSum);
//     }
//     return maxsum
// }
// console.log(maxSubArr([2,1,5,1,3,2],3));

//Variable Size Winwow
//"abcabcbb"
//"abc"

// function longUniqChar(s){
//     let set = new Set();
//     console.log(set, typeof set);
//     let left = 0;
//     let maxLen = 0;

//     for( let right = 0; right < s.length; right++){
//         while(set.has(s[right])){
//             set.delete(s[left]);
//             left++
//         }

//         set.add(s[right]);
//         maxLen = Math.max(maxLen, right-left+1)
//     }
//     return maxLen
// }
// console.log(longUniqChar("abcabcbb"));

//Prefix Sum Techiques

// arr = [2,4,1,3,5];
// prefix[i]- index 0 se i tk total
// prefix = [2,6,7,10,15]

function preSum(arr){
    let prefix = new Array(arr.length);
    prefix[0]= arr[0];

    for(let i =1; i< arr.length; i++){
        prefix[i]= prefix[i-1]+ arr[i]
    }
    return prefix
}
console.log(preSum([2,4,1,3,5]));
