class HashTable {
    constructor(size = 64) {
        this.keyMap = new Array(size);
    }

    _hash(key) {
        let total = 0;
        let WEIRD_PRIME = 31;
        for (let i = 0; i < Math.min(key.length, 100); i++) {
            let value = key.charCodeAt(i) - 96;
            total = (total * WEIRD_PRIME + value) % this.keyMap.length;
        }

        return total;
    }

    set(key, value) {
        const index = this._hash(key);
        const currentValueByKey = this.keyMap[index];

        if (typeof currentValueByKey === "undefined") {
            this.keyMap[index] = [];
        }

        this.keyMap[index].push([key, value]);
    }

    get(key) {
        const index = this._hash(key);
        const currentValueByKey = this.keyMap[index];

        if (Array.isArray(currentValueByKey) && currentValueByKey.length > 0) {
            return currentValueByKey.find(item => item[0] === key)?.[1];
        }

        return undefined;
    }

    keys() {
        const keys = new Set();
        for (const item of this.keyMap) {
            if (!Array.isArray(item)) continue;
            for (const [key] of item) {
                keys.add(key);
            }
        }

        return Array.from(keys);
    }

    values() {
        const values = new Set();
        for (const item of this.keyMap) {
            if (!Array.isArray(item)) continue;
            for (const [, value] of item) {
                values.add(value);
            }
        }

        return Array.from(values);
    }
}

const hashTable = new HashTable();
hashTable.set("darkblue", "#00008b");
console.log(hashTable.keyMap);

hashTable.set("salmon", "#fa8072");
console.log(hashTable.keyMap);

console.log(hashTable.get("darkblue"));
console.log(hashTable.get("salmon"));

console.log(hashTable.keys());
console.log(hashTable.values());

// Big O notation:
// Insertion: O(1) on average, but can degrade to O(n) in the worst case due to collisions.
// Deletion: O(1) on average, but can degrade to O(n) in the worst case due to collisions.
// Access: O(1) on average, but can degrade to O(n) in the worst case due to collisions.
// Search by key: O(1) on average, but can degrade to O(n) in the worst case due to collisions.
// Search by value: O(n) on average, as it requires scanning through all the buckets and their contents.

// Keys: O(n) on average, but can degrade to O(n^2) in the worst case due to collisions.
// Values: O(n) on average, but can degrade to O(n^2) in the worst case due to collisions.
