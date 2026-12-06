class Solution {
    /**
     * @param {string} word1
     * @param {string} word2
     * @return {string}
     */
    mergeAlternately(word1: string, word2: string): string {
        let i: number = 0
        let j: number = 0
        let res: string = ''
        while (i <= word1.length -1 && j <= word2.length - 1) { 
            res += word1[i]
            res += word2[j]
            i++
            j++
        }
        if (word1.length == word2.length) {
            return res
        } else if (word1.length > word2.length){
            return res + word1.slice(i)
        } else {
            return res + word2.slice(j)
        }
    }
}
