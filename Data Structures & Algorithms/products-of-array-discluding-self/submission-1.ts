class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {
        const n = nums.length
        let res: number[] = new Array(n).fill(1);

        for (let i=1; i < n; i ++) {
            res[i] = res[i -1] * nums[i -1]
        }
        let postfix = 1
        for (let i = n-1; i>=0; i--) {
            res[i] *= postfix
            postfix *= nums[i]
        }
        return res
    }
}


// nums = [1,2,3,4,5]
// res = [1,1,1,1,1]
// res[1] = res[0] * nums[0]

// 1, 2, 3, 4, 5
// 