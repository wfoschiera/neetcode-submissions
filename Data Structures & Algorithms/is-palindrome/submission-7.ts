class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */

    isPalindrome(s: string): boolean {
        function isAlphaNumeric(char: string): boolean {
            const code = char.charCodeAt(0);
            return (
                (code >= 48 && code <= 57) || // 0-9
                (code >= 97 && code <= 122) // a-z
            );
        }

        let i = 0;
        let j = s.length - 1;
        let si = s.toLowerCase();
        while (i < j) {
            if (!isAlphaNumeric(si[i])) {
                i += 1;
            } else if (!isAlphaNumeric(si[j])) {
                j -= 1;
            } else {
                if (si[i] !== si[j]) return false;
                i++;
                j--;
            }
        }
        return true;
    }
}
