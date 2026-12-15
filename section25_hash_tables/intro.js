// Hash tables are used to store key-value pairs
// They're used to quickly locate a data record given its key.

// Python: Dictionary
// JavaScript: Object or Map
// Java, Go, Scala: Map
// Ruby: Hash

// Hash function takes input (key) and returns an index in the underlying array of the hash table
// This index is used to store and retrieve the value associated with the key efficiently
// Hash function must return the same index for the same key consistently
// The index gives the place where the associated value should be stored

// Hash function takes data of arbitrary size (whether it's 10 characters or 1M characters) and return an output of fixed size

// Output can't be decrypted back to input

// Good Hash Function
// 1. Fast (i.e. constant time complexity)
// 2. Uniformly distributes keys to minimize collisions
// 3. Deterministic (same input always produces same output)