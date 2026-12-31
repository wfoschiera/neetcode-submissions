class Solution {
    /**
     * @param {string[]} words
     * @param {string} order
     * @return {boolean}
     */
    isAlienSorted(words: string[], order: string): boolean {
        const rank = new Map<string, number>([...order].map((ch, i) => [ch, i]));
        for (let i: number = 0; i < words.length-1; i++) {
            const w1: string = words[i];
            const w2: string = words[i + 1]
            if (w1.startsWith(w2)){
                if (w1.length > w2.length) {
                    return false
                }
            }
            const minLen = Math.min(w1.length, w2.length)
            for (let j: number = 0; j < minLen; j++){
                const l1 = w1[j]
                const l2 = w2[j]
                if (l1 != l2) {
                    if (rank.get(l1) > rank.get(l2)){
                        return false
                    } else {
                        break
                    }

                }
            }
        }
    
    return true
    }
}
