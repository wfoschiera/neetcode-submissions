class Solution {
    /**
     * @param {number[]} weights
     * @param {number} days
     * @return {number}
     */
    shipWithinDays(weights: number[], days: number): number {
        let l: number = Math.max(...weights)
        let r: number = weights.reduce((acc, w) => acc + w, 0)
        let res: number = r
        function canShip(cap: number) {
            let ships: number = 1
            let curCap: number = cap
            for (const w of weights) {
                if (curCap - w < 0){
                    ships++
                    curCap = cap
                }
                curCap = curCap - w
            }
            return !!(ships <= days)
        }
        while (l <= r) {
            let cap = Math.floor((l + r) / 2)
            if (canShip(cap)) {
                res = Math.min(res, cap)
                r = cap - 1
            } else {
                l = cap + 1
            }
        }
    return res
    }
}
