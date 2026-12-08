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
}

const maxHeap = new MaxBinaryHeap();
maxHeap.insert(10);
maxHeap.insert(20);
maxHeap.insert(5);
maxHeap.insert(30);
console.log(maxHeap.values);