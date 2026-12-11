class Node {
    constructor(value, priority) {
        this.value = value;
        this.priority = priority;
    }
}

class PriorityQueue {
    constructor() {
        this.values = [];
    }

    getParentIndex(index) {
        return Math.floor((index - 1) / 2);
    }

    insert(value, priority) {
        const node = new Node(value, priority);
        const valuesLength = this.values.push(node);
        let nodeIndex = valuesLength - 1;

        if (valuesLength === 1) {
            return nodeIndex;
        }

        while (nodeIndex > 0) {
            const parentIndex = this.getParentIndex(nodeIndex);
            if (this.values[parentIndex].priority < this.values[nodeIndex].priority) {
                break;
            }

            [this.values[parentIndex], this.values[nodeIndex]] = [this.values[nodeIndex], this.values[parentIndex]];
            nodeIndex = parentIndex;
        }

        return nodeIndex;
    }

    extractMax() {
        if (this.values.length === 0) {
            return null;
        }

        [this.values[0], this.values[this.values.length - 1]] = [this.values[this.values.length - 1], this.values[0]];
        const removingNode = this.values.pop();

        this.sinkDown();

        return removingNode;
    }

    getChildrenIndexes(index) {
        return [index * 2 + 1, index * 2 + 2];
    }

    sinkDown() {
        let i = 0;
        while (i < this.values.length) {
            const nodePriority = this.values[i].priority;
            const [leftChild, rightChild] = this.getChildrenIndexes(i);

            if (leftChild >= this.values.length) {
                break;
            }

            const leftPriority = this.values[leftChild].priority;
            const rightPriority = this.values[rightChild]?.priority;
            if (
                (nodePriority < leftPriority || typeof leftPriority === "undefined")
                && (nodePriority < rightPriority || typeof rightPriority === "undefined")
            ) {
                break;
            }

            const swapIndex = leftPriority < rightPriority ? leftChild : rightChild;
            [this.values[swapIndex], this.values[i]] = [this.values[i], this.values[swapIndex]];
            i = swapIndex;
        }
    }
}

const priorityQueue = new PriorityQueue();
priorityQueue.insert(1, 1)
priorityQueue.insert(1, 1)
priorityQueue.insert(2, 2)
priorityQueue.insert(3, 3)
priorityQueue.insert(4, 4)
priorityQueue.insert(5, 5)
priorityQueue.insert(6, 6)
console.log(priorityQueue.values);
priorityQueue.extractMax()
console.log(priorityQueue.values);

priorityQueue.extractMax()
console.log(priorityQueue.values);

priorityQueue.extractMax()
console.log(priorityQueue.values);