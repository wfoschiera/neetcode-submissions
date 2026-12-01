from collections import Counter


class Solution:
    def majorityElement(self, nums: List[int]) -> List[int]:
        cut_num = math.floor(len(nums) / 3)

        c = Counter(nums)
        res = []
        for k, v in c.items():
            if v > cut_num:
                res.append(k)
        return res
