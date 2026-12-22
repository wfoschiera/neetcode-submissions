/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */
class Solution {
    /**
     * @param {ListNode} head
     * @param {number} left
     * @param {number} right
     * @return {ListNode}
     */
    reverseBetween(
        head: ListNode | null,
        left: number,
        right: number,
    ): ListNode | null {
        if (!head || left === right) return head;

        const dummy = new ListNode(0, head);
        let prev = dummy;

        for (let i = 1; i < left; i++) {
            prev = prev.next!;
        }

        let curr = prev.next;
        for (let i = 0; i < right - left; i++) {
            let next = curr!.next;
            curr!.next = next!.next;
            next!.next = prev.next;
            prev.next = next;
        }

        return dummy.next;
    }
}