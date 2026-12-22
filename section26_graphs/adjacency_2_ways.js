// There are 2 common ways to represent a graph in memory:

// 1. Adjacency Matrix - a 2D array where matrix[i][j] indicates the presence of an edge between vertex i and vertex j
// Example:
// [[0, 1, 0],
//  [1, 0, 1],
//  [0, 1, 0]]

// 2. Adjacency List - an array of lists (or hash map) where each list contains the neighbors of a vertex
// Example with array:
// [
//   [1],    // Neighbors of vertex 0
//   [0, 2], // Neighbors of vertex 1
//   [1]     // Neighbors of vertex 2
// ]

// Example with hash map:
// {
//   "A": ["B"],        // Neighbors of vertex 0
//   "B": ["A", "C"],   // Neighbors of vertex 1
//   "C": ["B"]         // Neighbors of vertex 2
// }

// Difference & Big O (V - number of vertices, E - number of edges):
// Operation           Adjacency Matrix       Adjacency List
// Add Vertex          O(V^2)                 O(1)
// Add Edge            O(1)                   O(1)
// Remove Vertex       O(V^2)                 O(V + E)
// Remove Edge         O(1)                   O(E)
// Check Edge          O(1)                   O(V + E)
// Space Complexity    O(V^2)                 O(V + E)

// Adjacency Matrix
// - Takes more space as the number of vertices increases, regardless of the number of edges
// - Slower to iterate over all edges
// - Faster to check specific edge

// Adjacency List
// - Takes less space if we have a lot of nodes, but relatively few edges
// - Faster to iterate over all edges
// - Slower to check specific edge

// Real world data often tends to be sparsed (a lot of nodes but relatively few edges), making adjacency lists more space-efficient