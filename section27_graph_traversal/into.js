// Tree - a special type of graph with one path between any two vertices (no cycles)

// Why you should care about graph traversal:
// Peer to peer networking
// Web crawlers
// Finding "closest" matches / recommendations
// Shortest path problems: GPS navigation systems / AI (shortest path to win the game)

// Like with trees, we can traverse graphs using:
// 1. Depth-First Search (DFS)
// 2. Breadth-First Search (BFS)

// Depth-First Search (DFS)
// Explore as far as possible along each branch before backtracking
// Mark vertices as visited to avoid cycles
// If we are at dead end (no unvisited neighbours), backtrack to previous vertex

// Breadth-First Search (BFS)
// Explore all neighbours at the current depth before moving to the next level
// Use a queue to keep track of vertices to visit next
// Mark vertices as visited to avoid cycles
