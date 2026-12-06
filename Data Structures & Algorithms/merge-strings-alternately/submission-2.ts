class Solution {
    /**
     * @param {string} word1
     * @param {string} word2
     * @return {string}
     */
    mergeAlternately(word1: string, word2: string): string {
        let i: number = 0;
        let j: number = 0;
        let res: string[] = [];
        while (i <= word1.length - 1 && j <= word2.length - 1) {
            res.push(word1[i]);
            res.push(word2[j]);
            i++;
            j++;
        }
        if (word1.length > word2.length) {
            res.push(word1.slice(i));
        } else {
            res.push(word2.slice(j));
        }
        return res.join("");
    }
}
