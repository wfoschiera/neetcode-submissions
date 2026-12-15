class Solution {
    /**
     * @param {number[]} people
     * @param {number} limit
     * @return {number}
     */
    numRescueBoats(people: number[], limit: number): number {
        let count:number=0;
        let i:number = 0;
        let j: number = people.length-1;
        people.sort((a, b) => a - b)
        while (i <= j) {
            if (people[i] + people[j] <= limit) {
                i++
                j--
            } else {
                j--
            }
            count++
        }
        return count
    }
}