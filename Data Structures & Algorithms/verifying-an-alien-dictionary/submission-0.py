class Solution:
    def isAlienSorted(self, words: List[str], order: str) -> bool:
        i = 0
        j = 1

        order_idx = {letter: idx for idx, letter in enumerate(order)}
        while j < len(words):
            w1, w2 = words[i], words[j]
            min_len = min(len(w1), len(w2))
            if w1[:min_len] == w2[:min_len]:
                if len(w1) > len(w2):
                    return False

            for let1, let2 in zip(w1, w2):
                if order_idx[let1] < order_idx[let2]:
                    break
                elif order_idx[let1] == order_idx[let2]:
                    continue
                else:
                    return False
            i += 1
            j += 1
        return True