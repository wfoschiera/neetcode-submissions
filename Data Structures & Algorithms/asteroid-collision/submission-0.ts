class Solution {
    /**
     * @param {number[]} asteroids
     * @return {number[]}
     */
    asteroidCollision(asteroids: number[]): number[] {
        let stack: number[] = [];
        let i: number = 0;
        let j: number = 0;

        for (let a of asteroids) {
            while (stack.length > 0 && a < 0 && stack[stack.length - 1] > 0) {
                const diff = a + stack[stack.length - 1]; // diff > 0 (left side wins); diff < 0 (right side wins); diff == 0 (both destroyed)
                if (diff < 0) {
                    stack.pop();
                } else if (diff > 0) {
                    a = 0;
                } else {
                    a = 0;
                    stack.pop();
                }
            }
            if (a !== 0) {
                stack.push(a);
            }
        }
        return stack;
    }
}
