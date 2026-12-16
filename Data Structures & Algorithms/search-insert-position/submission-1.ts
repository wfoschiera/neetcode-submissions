class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    searchInsert(nums: number[], target: number): number {
        let l:number = 0;
        let r:number = nums.length - 1;
        let mid = Math.floor((l+r)/2);
        while (l <= r) {
            mid = Math.floor((l+r)/2);
            if (nums[mid] == target){
                return mid
            } else if (nums[mid] > target){
                r = mid - 1
            } else if (nums[mid] < target) {
                l = mid + 1
            } 
        }
        return l
    }
}
