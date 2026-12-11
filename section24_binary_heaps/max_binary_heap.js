class MaxBinaryHeap {
    constructor() {
        this.values = [];
    }

    getParentIndex(index) {
        return Math.floor((index - 1) / 2);
    }

    insert(value) {
        const valuesLength = this.values.push(value);
        let valueIndex = valuesLength - 1;

        if (valuesLength === 1) {
            return valueIndex;
        }

        while (valueIndex > 0) {
            const parentIndex = this.getParentIndex(valueIndex);
            if (this.values[parentIndex] >= this.values[valueIndex]) {
                break;
            }

            [this.values[parentIndex], this.values[valueIndex]] = [this.values[valueIndex], this.values[parentIndex]];
            valueIndex = parentIndex;
        }

        return valueIndex;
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
            const el = this.values[i];
            const [leftChild, rightChild] = this.getChildrenIndexes(i);

            if (leftChild >= this.values.length) {
                break;
            }

            const leftEl = this.values[leftChild];
            const rightEl = this.values[rightChild];
            if (
                (el >= leftEl || typeof leftEl === "undefined")
                && (el >= rightEl || typeof rightEl === "undefined")
            ) {
                break;
            }

            const swapIndex = leftEl > rightEl ? leftChild : rightChild;
            [this.values[swapIndex], this.values[i]] = [this.values[i], this.values[swapIndex]];
            i = swapIndex;
        }
    }
}

const maxHeap = new MaxBinaryHeap();
maxHeap.insert(1)
maxHeap.insert(2)
maxHeap.insert(3)
maxHeap.insert(4)
maxHeap.insert(5)
maxHeap.insert(6)
maxHeap.extractMax()
console.log(maxHeap.values);

maxHeap.extractMax()
console.log(maxHeap.values);

maxHeap.extractMax()
console.log(maxHeap.values);