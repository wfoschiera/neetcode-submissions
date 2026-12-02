class Solution:
    def subarraySum(self, nums: List[int], k: int) -> int:
        count = 0
        total = 0
        prefix_counts = defaultdict(int)
        prefix_counts[0] = 1
        
        for num in nums:
            total += num
            count += prefix_counts.get(total - k, 0)
            prefix_counts[total] += 1
            
        return count