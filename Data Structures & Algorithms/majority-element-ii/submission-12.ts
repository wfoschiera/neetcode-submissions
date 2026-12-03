class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    majorityElement(nums: number[]): number[] {
        const map = new Map<number, number>();
        const n = Math.floor(nums.length / 3)
        for (const num of nums) {
            map.set(num, (map.get(num) || 0) + 1)
        }
        let res = new Array<number>();
        for (const [key, value] of map.entries()) {
            if (value > n) {
                res.push(key)
            }
        }
        return res

    }
}
