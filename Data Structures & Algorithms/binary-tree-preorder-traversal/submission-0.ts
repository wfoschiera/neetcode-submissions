/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */
class Solution {
    /**
     * @param {TreeNode} root
     * @return {number[]}
     */

    dfs(node: TreeNode, visited: Set<TreeNode>, res: number[]) {
        if (node == null || node == undefined) {
            return;
        }
        visited.add(node);
        res.push(node.val);
        this.dfs(node.left, visited, res);
        this.dfs(node.right, visited, res);
    }
    preorderTraversal(root: TreeNode | null): number[] {
        let res: number[] = [];
        let visited: Set<TreeNode> = new Set();

        this.dfs(root, visited, res);
        return res;
    }
}
