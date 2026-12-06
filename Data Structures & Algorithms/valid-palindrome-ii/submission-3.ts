class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    validPalindrome(s: string): boolean {
        function helper(i: number, j: number, count: number){
            if (count > 1) {
                return false
            }
            console.log("i: ", i, "j: ", j)
            while (i < j) {
                if (s[i] != s[j]) {
                    count++
                    return !!helper(i+1, j, count) || !!helper(i, j-1, count)
                } else {
                    i++
                    j--
                }
            }
            return true
        }
        return helper(0, s.length-1, 0)
    }
}
