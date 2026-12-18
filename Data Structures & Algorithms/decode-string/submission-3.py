class Solution:
    def decodeString(self, s: str) -> str:
        stack: list = []

        for char in s:
            if char != "]":
                stack.append(char)
            else:
                substr: str = ""
                while stack and stack[-1] != "[":
                    substr = stack.pop() + substr
                stack.pop()

                k: str = ""
                while stack and stack[-1].isdigit():
                    k = stack.pop() + k
                stack.append(int(k) * substr)

        return "".join(stack)