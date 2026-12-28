class ListNode {
    val: number;
    next: ListNode | null;
    prev: ListNode | null;

    /**
     * @param {number} val
     * @param {ListNode} next
     * @param {ListNode} prev
     */
    constructor(val: number, next: ListNode | null = null, prev: ListNode | null = null) {
        this.val = val;
        this.next = next;
        this.prev = prev;
    }
}

class MyCircularQueue {
    private capacity: number;
    private head: ListNode;
    private tail: ListNode;

    /**
     * @param {number} k
     */
    constructor(k: number) {
        this.capacity = k;
        this.head = new ListNode(0);
        this.tail = new ListNode(0, null, this.head);
        this.head.next = this.tail;
    }

    /**
     * @param {number} value
     * @return {boolean}
     */
    enQueue(value: number): boolean {
        if (this.isFull()) return false;
        const cur = new ListNode(value, this.tail, this.tail.prev);
        this.tail.prev!.next = cur;
        this.tail.prev = cur;
        this.capacity--;
        return true;
    }

    /**
     * @return {boolean}
     */
    deQueue(): boolean {
        if (this.isEmpty()) return false;
        this.head.next = this.head.next!.next;
        this.head.next!.prev = this.head;
        this.capacity++;
        return true;
    }

    /**
     * @return {number}
     */
    Front(): number {
        return this.isEmpty() ? -1 : this.head.next!.val;
    }

    /**
     * @return {number}
     */
    Rear(): number {
        return this.isEmpty() ? -1 : this.tail.prev!.val;
    }

    /**
     * @return {boolean}
     */
    isEmpty(): boolean {
        return this.head.next === this.tail;
    }

    /**
     * @return {boolean}
     */
    isFull(): boolean {
        return this.capacity === 0;
    }
}

/**
 * Your MyCircularQueue object will be instantiated and called as such:
 * var obj = new MyCircularQueue(k)
 * var param_1 = obj.enQueue(value)
 * var param_2 = obj.deQueue()
 * var param_3 = obj.Front()
 * var param_4 = obj.Rear()
 * var param_5 = obj.isEmpty()
 * var param_6 = obj.isFull()
 */
