class Solution {
    /**
     * @param {string} s
     * @return {string}
     */
    decodeString(s: string): string {
        // let res: string = '';
        let stack = [];
        for (const chr of s) {
            if (chr != "]") {
                stack.push(chr);
            } else {
                let substr: string = "";
                while (stack[stack.length - 1] != "[") {
                    substr = stack.pop() + substr;
                }
                stack.pop();

                let k: string = "";
                while (stack.length > 0 && stack[stack.length-1] >= "0" && stack[stack.length-1] <= "9") {
                    k = stack.pop() + k;
                }
                stack.push(substr.repeat(Number(k)));
            }
        }
        return stack.join("");
    }
}
