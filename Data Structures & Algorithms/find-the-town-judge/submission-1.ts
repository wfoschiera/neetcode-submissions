class Solution {
    /**
     * @param {number} n
     * @param {number[][]} trust
     * @return {number}
     */
    findJudge(n: number, trust: number[][]): number {
        let scores = new Array(n+1).fill(0);
        for (let i:number =0; i<trust.length;i++) {
            const src = trust[i][0]
            const dst = trust[i][1]
            scores[src]--
            scores[dst]++
        }
        for (let i = 1; i < scores.length; i++){
            if (scores[i] == n-1) {
                return i
            }
        }
        return -1
    }
}