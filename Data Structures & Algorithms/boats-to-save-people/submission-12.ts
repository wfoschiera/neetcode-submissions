class Solution {
    /**
     * @param {number[]} people
     * @param {number} limit
     * @return {number}
     */
    numRescueBoats(people: number[], limit: number): number {
        let boats: number = 0;
        let i: number = 0;
        let j: number = people.length - 1;
        people.sort((a, b) => a - b);
        while (i <= j) {
            // If the lightest and heaviest person can share a boat, move the left pointer
            if (people[i] + people[j] <= limit) {
                i++;
            }
            // The heaviest person ALWAYS gets a boat (either alone or shared)
            j--;
            boats++;
        }
        return boats;
    }
}
