class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number}
     */
    subarraySum(nums: number[], k: number): number {
        let curSum = 0;
        let res = 0;
        const map = new Map<number, number>();
        map.set(0, 1);

        for (const num of nums) {
            curSum += num;
            res += map.get(curSum - k) ?? 0;
            map.set(curSum, (map.get(curSum) ?? 0) + 1);
        }
        return res;
    }
}
