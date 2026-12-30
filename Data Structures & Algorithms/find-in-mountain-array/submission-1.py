class Solution:
    def findInMountainArray(self, target: int, mountainArr: "MountainArray") -> int:
        if mountainArr.length() < 3:
            return False
        cache = {}

        def cached_get(idx):
            if idx not in cache:
                cache[idx] = mountainArr.get(idx)
            return cache[idx]

        r = mountainArr.length() - 1

        def get_highest() -> int:
            l = 0
            r = mountainArr.length() - 1
            while l != r:
                mid = (l + r) // 2
                if cached_get(mid) < cached_get(mid + 1):
                    l = mid + 1
                else:
                    r = mid
            return l

        def binary_search(l, r, ord):

            while l <= r:
                mid = (l + r) // 2
                if cached_get(mid) == target:
                    return True, mid
                elif cached_get(mid) < target:
                    if ord == 'asc':
                        l = mid + 1
                    else:
                        r = mid - 1
                else:
                    if ord == 'asc':
                        r = mid - 1
                    else: 
                        l = mid + 1
            return False, -1

        peak = get_highest()

        res, idx = binary_search(0, peak, 'asc')
        if res is True:
            return idx
        res, idx = binary_search(peak, r, 'desc')
        if res is True:
            return idx
        return -1
