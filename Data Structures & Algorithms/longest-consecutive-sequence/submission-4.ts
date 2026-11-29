class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {
        let hash_map = new Set(nums);
        let max_count = 0;
        for (var num of hash_map) {
            if (!hash_map.has(num - 1)) {
                let currentNum = num;
                let count = 1;
                while (hash_map.has(currentNum + 1)) {
                    currentNum += 1;
                    count += 1;
                }
                max_count = Math.max(max_count, count);
            }
        }
        return max_count;
    }
}