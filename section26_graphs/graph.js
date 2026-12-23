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
}

const flights = new Graph();
flights.addVertex("New York");
flights.addVertex("San Francisco");
flights.addVertex("Los Angeles");
flights.addEdge("New York", "San Francisco");
flights.addEdge("San Francisco", "Los Angeles");
flights.removeVertex("San Francisco");

console.log(flights.adjacencyList);