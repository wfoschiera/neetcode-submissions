class Solution:
    def subarraySum(self, nums: List[int], k: int) -> int:
        count = 0
        cur_sum = 0
        prefix_counts = {0: 1}

        for num in nums:
            cur_sum += num
            count += prefix_counts.get(cur_sum - k, 0)
            prefix_counts[cur_sum] = prefix_counts.get(cur_sum, 0) + 1

        return count
