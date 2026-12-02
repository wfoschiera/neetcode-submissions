class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number}
     */
    subarraySum(nums: number[], k: number): number {
        let curSum = 0;
        let res = 0;
        let hashMap: Map<number, number> = new Map();
        hashMap.set(0, 1);

        for (var num of nums) {
            curSum += num;
            let diff = curSum - k;
            let curValue = hashMap.get(diff) || 0;
            res += curValue;
            hashMap.set(curSum, (hashMap.get(curSum) || 0) + 1);
        }
        return res;
    }
}
