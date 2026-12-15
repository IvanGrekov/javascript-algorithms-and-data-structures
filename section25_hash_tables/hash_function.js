function hash(key, storageLength) {
    let total = 0;
    for (let i = 0; i < key.length; i++) {
        total += key.charCodeAt(i) - 96;
    }
    return total % storageLength;
}

console.log(hash("pink", 10)) // 0
console.log(hash("pink", 10)) // 0
console.log(hash("orangered", 10)) // 7
console.log(hash("orangered", 10)) // 7
console.log(hash("cyan", 10)) // 3
console.log(hash("cyan", 10)) // 3

// Problems
// It works with strings only
// Not constant time complexity
// Could be a little random