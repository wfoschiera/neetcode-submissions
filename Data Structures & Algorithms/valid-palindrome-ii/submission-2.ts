class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    validPalindrome(s: string): boolean {
        function helper(s: string, count: number){
            let i: number = 0;
            let j: number = s.length-1;
            console.log("S: ", s)
            while (i < j) {
                if (s[i] != s[j]) {
                    count++
                    if (count > 1) {
                        return false
                    }
                    return !!helper(s.slice(i+1,j+1), count) || !!helper(s.slice(i, j), count)
                } else {
                    i++
                    j--
                }
            }
            return true
        }
        return helper(s, 0)
    }
}
