class Solution {
    /**
     * @param {string[]} operations
     * @return {number}
     */
    calPoints(operations: string[]): number {
        let record = new Array<number>(1).fill(0);
        for (const op of operations) {
            switch (op) {
                case "+":
                    // const n = record.length;
                    // let arrVal = record.slice(Math.max(n - 2, 0), n)
                    // let newVal = arrVal.reduce((a, b) => Number(a) + Number(b));
                    // record.push(newVal);
                    const top = record.pop()!;
                    const newTop = record[record.length -1] + top;
                    record.push(top);
                    record.push(newTop);
                    break;
                case "D":
                    record.push(record[record.length - 1] * 2);
                    break;
                case "C":
                    record.pop();
                    break;
                default:
                    record.push(Number(op));
                    break;
            }
        }
        return record.reduce((a, b) => a + b);
    }
}
