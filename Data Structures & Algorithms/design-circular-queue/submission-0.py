class ListNode:
    def __init__(self, val=0, next=None, previous=None):
        self.val = val
        self.next = next
        self.previous = previous


class MyCircularQueue:

    def __init__(self, k: int):
        self.head = ListNode()
        self.tail = ListNode()
        self.head.next = self.tail
        self.tail.previous = self.head
        self.capacity = k
        self.counter = 0

    def enQueue(self, value: int) -> bool:
        if self.counter >= self.capacity:
            return False

        last_node = self.tail.previous
        new_node = ListNode(val=value, next=self.tail, previous=last_node)
        last_node.next = new_node
        self.tail.previous = new_node
        self.counter += 1
        return True

    def deQueue(self) -> bool:
        if self.counter == 0:
            return False
        cur_node = self.head.next
        new_first = cur_node.next
        new_first.previous = self.head
        self.head.next = new_first
        self.counter -= 1
        return True

    def Front(self) -> int:
        if self.isEmpty():
            return -1
        return self.head.next.val

    def Rear(self) -> int:
        if self.isEmpty():
            return -1
        return self.tail.previous.val

    def isEmpty(self) -> bool:
        return self.counter == 0

    def isFull(self) -> bool:
        return self.counter == self.capacity


# Your MyCircularQueue object will be instantiated and called as such:
# obj = MyCircularQueue(k)
# param_1 = obj.enQueue(value)
# param_2 = obj.deQueue()
# param_3 = obj.Front()
# param_4 = obj.Rear()
# param_5 = obj.isEmpty()
# param_6 = obj.isFull()