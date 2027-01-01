class Solution:
    def findJudge(self, n: int, trust: List[List[int]]) -> int:
        scores = defaultdict(int)
        for src, dst in trust:
            scores[src] -= 1
            scores[dst] += 1
        for i in range(1, n + 1):
            if scores[i] == n - 1:
                return i
        return -1