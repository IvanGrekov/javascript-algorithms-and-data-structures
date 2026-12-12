class Node {
    constructor(value, priority) {
        this.value = value;
        this.priority = priority;
    }
}

class PriorityQueue {
    constructor() {
        this.nodes = [];
    }

    getParentIndex(index) {
        return Math.floor((index - 1) / 2);
    }

    enqueue(value, priority) {
        const node = new Node(value, priority);
        const nodesLength = this.nodes.push(node);
        let nodeIndex = nodesLength - 1;

        if (nodesLength === 1) {
            return nodeIndex;
        }

        while (nodeIndex > 0) {
            const parentIndex = this.getParentIndex(nodeIndex);
            if (this.nodes[parentIndex].priority < this.nodes[nodeIndex].priority) {
                break;
            }

            [this.nodes[parentIndex], this.nodes[nodeIndex]] = [this.nodes[nodeIndex], this.nodes[parentIndex]];
            nodeIndex = parentIndex;
        }

        return nodeIndex;
    }

    dequeue() {
        if (this.nodes.length === 0) {
            return null;
        }

        [this.nodes[0], this.nodes[this.nodes.length - 1]] = [this.nodes[this.nodes.length - 1], this.nodes[0]];
        const removingNode = this.nodes.pop();

        this.sinkDown();

        return removingNode;
    }

    getChildrenIndexes(index) {
        return [index * 2 + 1, index * 2 + 2];
    }

    sinkDown() {
        let sinkingNodeIndex = 0;
        while (sinkingNodeIndex < this.nodes.length) {
            const nodePriority = this.nodes[sinkingNodeIndex].priority;
            const [leftChildIndex, rightChildIndex] = this.getChildrenIndexes(sinkingNodeIndex);

            if (leftChildIndex >= this.nodes.length) {
                break;
            }

            const leftPriority = this.nodes[leftChildIndex]?.priority;
            const rightPriority = this.nodes[rightChildIndex]?.priority;
            if (
                (nodePriority < leftPriority || typeof leftPriority === "undefined")
                && (nodePriority < rightPriority || typeof rightPriority === "undefined")
            ) {
                break;
            }

            const swapIndex = leftPriority < rightPriority ? leftChildIndex : rightChildIndex;
            [this.nodes[swapIndex], this.nodes[sinkingNodeIndex]] = [this.nodes[sinkingNodeIndex], this.nodes[swapIndex]];
            sinkingNodeIndex = swapIndex;
        }
    }
}

const priorityQueue = new PriorityQueue();
priorityQueue.enqueue("highest priority", 1)
priorityQueue.enqueue("highest priority", 1)
priorityQueue.enqueue("high priority", 2)
priorityQueue.enqueue("medium priority", 3)
priorityQueue.enqueue("low priority", 4)
priorityQueue.enqueue("lower priority", 5)
priorityQueue.enqueue("lowest priority", 6)
console.log(priorityQueue.nodes);
priorityQueue.dequeue()
console.log(priorityQueue.nodes);

priorityQueue.dequeue()
console.log(priorityQueue.nodes);

priorityQueue.dequeue()
console.log(priorityQueue.nodes);