class Graph {
    constructor() {
        this.adjacencyList = new Map();
    }

    addVertex(vertex) {
        if (!this.adjacencyList.has(vertex)) {
            this.adjacencyList.set(vertex, new Set());
        }

        return this.adjacencyList.get(vertex);
    }

    addEdge(vertex1, vertex2) {
        this.#mergeVertexEdges(vertex1, vertex2);
        this.#mergeVertexEdges(vertex2, vertex1);
    }

    removeEdge(vertex1, vertex2) {
        this.#filterVertexEdges(vertex1, vertex2);
        this.#filterVertexEdges(vertex2, vertex1);
    }

    removeVertex(removingVertex) {
        this.#validateVertex(removingVertex);

        const removedVertexEdges = this.adjacencyList.get(removingVertex);

        for (const vertex of removedVertexEdges.values()) {
            this.#filterVertexEdges(vertex, removingVertex);
        }

        this.adjacencyList.delete(removingVertex);

        return removedVertexEdges;
    }

    #validateVertex(vertex) {
        if (!this.adjacencyList.has(vertex)) {
            throw new Error(`${vertex} vertex doesn't exist`);
        }
    }

    #validateEdgeVertices(vertex1, vertex2) {
        if (!this.adjacencyList.has(vertex1)) {
            throw new Error(`${vertex1} vertex doesn't exist`);
        }

        if (!this.adjacencyList.has(vertex2)) {
            throw new Error(`${vertex2} vertex doesn't exist`);
        }

        if (vertex1 === vertex2) {
            throw new Error(`Cannot connect vertex with itself: ${vertex1}`);
        }
    }

    #mergeVertexEdges(vertex1, vertexToConnect) {
        this.#validateEdgeVertices(vertex1, vertexToConnect);

        const edges = new Set(this.adjacencyList.get(vertex1));
        edges.add(vertexToConnect);
        this.adjacencyList.set(vertex1, edges);
    }

    #filterVertexEdges(vertex1, vertexToUnconnect) {
        this.#validateEdgeVertices(vertex1, vertexToUnconnect);

        const edges = new Set(this.adjacencyList.get(vertex1));
        edges.delete(vertexToUnconnect);
        this.adjacencyList.set(vertex1, edges);
    }

    dfsRecursive(startingVertex) {
        const result = [];
        const visitedMap = new Map();

        const dfsHelper = (vertex) => {
            if (!vertex || !this.adjacencyList.has(vertex)) return;

            result.push(vertex);
            visitedMap.set(vertex, true);

            const neighbors = this.adjacencyList.get(vertex);
            for (const neighborVertex of neighbors.values()) {
                if (visitedMap.get(neighborVertex)) continue;
                dfsHelper(neighborVertex);
            }
        }

        dfsHelper(startingVertex);

        return result;
    }

    dfsIterative(startingVertex) {
        if (!startingVertex || !this.adjacencyList.has(startingVertex)) return;

        const result = [];
        const visitedMap = new Map();
        // Here we could use queue = LinkedList to cheaply remove from the beginning
        // That would help us preserve the same result order like we get from dfsRecursive
        const stack = [startingVertex];

        while (stack.length) {
            const vertex = stack.pop();

            if (visitedMap.get(vertex)) continue;

            result.push(vertex);
            visitedMap.set(vertex, true);

            const neighbors = this.adjacencyList.get(vertex);
            for (const neighborVertex of neighbors.values()) {
                stack.push(neighborVertex);
            }
        }

        return result;
    }
}

const g = new Graph();
g.addVertex("A");
g.addVertex("B");
g.addVertex("C");
g.addVertex("D");
g.addVertex("E");
g.addVertex("F");
g.addEdge("A", "B");
g.addEdge("A", "C");
g.addEdge("B", "D");
g.addEdge("C", "E");
g.addEdge("D", "E");
g.addEdge("D", "F");
g.addEdge("E", "F");

console.log(g.dfsRecursive("A"));
console.log(g.dfsIterative("A"));