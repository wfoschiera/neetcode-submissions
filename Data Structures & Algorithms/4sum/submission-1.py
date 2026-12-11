class Solution:
    def fourSum(self, nums: List[int], target: int) -> List[List[int]]:
        i = 0
        j = 1
        k = 2
        l = 3
        res = set()
        nums.sort()

        for i in range(len(nums)):
            for j in range(i+1, len(nums)):
                for k in range(j+1, len(nums)):
                    for l in range(k+1,len(nums)):
                        if nums[i] + nums[j] + nums[k] + nums[l] == target:
                            res.add((nums[i], nums[j], nums[k], nums[l]))

        
        return list(res)
