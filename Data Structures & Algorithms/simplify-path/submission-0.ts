class Solution {
    /**
     * @param {string} path
     * @return {string}
     */
    simplifyPath(path: string): string {
        let res: string[] = [];
        let parts = path.split('/');
        for (let part of parts) {
            if (part === '' || part === '.') {
                continue;
            } else if (part === '..') {
                if (res.length > 0) {
                    res.pop();
                }
            } else {
                res.push(part);
            }
        }
        return '/' + res.join('/');
    }
}