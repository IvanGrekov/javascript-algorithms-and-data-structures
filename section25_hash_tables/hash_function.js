function hash(key, storageLength) {
    let total = 0;
    for (let i = 0; i < key.length; i++) {
        total += key.charCodeAt(i) - 96;
    }
    return total % storageLength;
}

// console.log(hash("pink", 10)) // 0
// console.log(hash("pink", 10)) // 0
// console.log(hash("orangered", 10)) // 7
// console.log(hash("orangered", 10)) // 7
// console.log(hash("cyan", 10)) // 3
// console.log(hash("cyan", 10)) // 3

// Problems
// It works with strings only
// Not constant time complexity
// Could be a little more random

function hashhh(key, storageLength) {
    let total = 0;
    const WEIRD_PRIME_NUMBER = 31;
    for (let i = 0; i < Math.min(key.length, 100); i++) {
        const value = key.charCodeAt(i) - 96;
        total = (total * WEIRD_PRIME_NUMBER + value) % storageLength;
    }
    return total % storageLength;
}

// Ways to handle collisions
// 1. Separate chaining: Store multiple key-value pairs at the same index using a data structure like an array or linked list.
// [["pink"], "orangered", "cyan"]
//  ["blue"]

// 2. Linear probing: Find the next available slot in the array when a collision occurs.
// ["pink", "orangered", "cyan"]
//  "blue" ->
// ["pink", "orangered", "cyan", "blue"]