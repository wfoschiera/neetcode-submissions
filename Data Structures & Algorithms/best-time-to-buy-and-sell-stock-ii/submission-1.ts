class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {
        let i: number = 1;
        let profit: number = 0;

        for (let i=1; i<prices.length; i++) {
            let curr:number = prices[i]
            let prev: number = prices[i-1]
            if (curr > prev) {
                profit += (curr - prev)
            }
        }

        return profit
    }
}
