from collections import Counter


class Solution:
    def majorityElement(self, nums: List[int]) -> List[int]:
        cut_num = len(nums) / 3

        res = []
        for k, v in Counter(nums).items():
            if v > cut_num:
                res.append(k)
        return res
