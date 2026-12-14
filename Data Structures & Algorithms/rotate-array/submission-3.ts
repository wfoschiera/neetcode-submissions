class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {void} Do not return anything, modify nums in-place instead.
     */
    reverse(arr: number[], start: number, end: number): void {
        while (start < end) {
            const temp = arr[start];
            arr[start] = arr[end];
            arr[end] = temp;
            start++;
            end--;
        }
    }
    rotate(nums: number[], k: number): void {
        const n = nums.length
        let k1 = k % nums.length;
        this.reverse(nums, 0, n - 1);
        // console.log("step 1: ", nums)
        this.reverse(nums, 0, k1 - 1);
        // console.log("step 2: ", nums)
        this.reverse(nums, k1, n - 1);
        // console.log("step 3: ", nums)
    }
}
