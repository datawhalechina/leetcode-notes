# 1.3 二分查找（二）：边界与变形

> 二分的模板看着只有几行，自己一写就容易出问题：要么死循环，要么漏掉答案，要么边界越界。这一篇专门收拾这些细节：区间怎么定、`mid` 怎么取、直接法和排除法怎么选、怎么找左边界和右边界，最后认识一下「二分答案」。

## 1. 先定区间：左闭右闭，还是左闭右开

![图 1-13　两种区间写法](../images/fig-1-13.svg)

左闭右闭与左闭右开。

二分的核心是「在某个区间里找」。区间有两端，每一端都可以是「包含」或者「不包含」。常见的有两种写法，选哪一种都行，但 **从头到尾要统一**。

| 对比项 | 左闭右闭 `[left, right]` | 左闭右开 `[left, right)` |
|--------|--------------------------|--------------------------|
| 初始值 | `left = 0`，`right = n - 1` | `left = 0`，`right = n` |
| 区间里有元素的条件 | `left <= right` | `left < right` |
| 区间为空的条件 | `left > right` | `left >= right` |
| 目标在右边 | `left = mid + 1` | `left = mid + 1` |
| 目标在左边 | `right = mid - 1` | `right = mid` |
| 循环结束时 | 区间为空，什么都没剩 | 只剩 `left == right` 一个位置 |

两种写法算的是同一件事，区别只在「右端点算不算在区间里」。

**给新手的建议：先统一用左闭右闭 `[left, right]`。** 它的好处是 `left` 和 `right` 都指向真实的元素，区间为空的条件就是最直观的 `left > right`，不用多想。

> 左闭右开也有它的好处：循环结束时 `left == right`，答案直接落在 `left` 上。等写熟了可以换着用，但别在同一段代码里混着用。

## 2. mid 取左还是取右

![图 1-14　区间长度为偶数时](../images/fig-1-14.svg)

中间有两个：mid 可以取左，也可以取右。

当区间长度是偶数时，正中间有两个位置。比如 `left = 0, right = 1`，中间是 0 和 1：

- `mid = left + (right - left) // 2` 得到 `0`，取 **偏左** 的那个；
- `mid = left + (right - left + 1) // 2` 得到 `1`，取 **偏右** 的那个。

在 704 这种「找得到就返回」的题里，两种取法都能过。因为每次不管取哪个，区间都会缩小，不会漏掉元素。

但到了「找边界」「排除法」的题里，取左还是取右就很关键了：**取错了可能让区间原地不动，死循环。** 下面 3.4 节会看到具体是哪一种组合。

## 3. 两种写法：直接法与排除法

![图 1-15　直接法与排除法](../images/fig-1-15.svg)

直接法命中就返回，排除法先排除半边。

同样一个二分，代码结构有两种写法：

- **直接法**：每轮先看 `mid` 是不是目标，是就当场返回；
- **排除法**：每轮不问「是不是」，只砍掉确定不可能的一半，最后剩一格再验货。

先把熟悉的直接法看完整，再来看排除法到底怎么想。

### 3.1 直接法：命中就返回

就是 1.2 节写的写法：算出 `mid`，先判断等不等，相等就立刻返回；不等再决定扔哪边。

```python
class Solution:
    def search(self, nums: List[int], target: int) -> int:
        left, right = 0, len(nums) - 1

        while left <= right:
            mid = left + (right - left) // 2
            if nums[mid] == target:
                return mid              # 命中，直接走人
            elif nums[mid] < target:
                left = mid + 1          # 目标只可能在右边
            else:
                right = mid - 1         # 目标只可能在左边

        return -1
```

特点很鲜明：

- 循环条件是 `left <= right`；
- 循环体有 3 个分支，其中一个负责「找到就返回」；
- 循环正常结束，说明区间空了，一定没找到，直接返回 `-1`。

看一个例子：`nums = [1, 3, 5, 7, 9]`，找 `target = 7`。第 1 轮 `mid = 2`，`5 < 7`，砍掉左边；第 2 轮 `mid = 3`，`7 == 7`，当场返回下标 3：

![图 1-16　直接法](../images/fig-1-16.svg)

先砍掉一半，mid 命中就立刻返回。

### 3.2 排除法：先换个问法，再砍半边

排除法的代码更短，但动手前要先在脑子里换一个问法。

直接法问的是「`target` 在不在数组里」。排除法问的是：

> **第一个大于等于 `target` 的位置**：它在哪？

为什么换成这个问法？因为数组是有序的，看 `mid` 这一格就能整段整段地砍：

- `nums[mid] < target`：`mid` 和它左边都比 `target` 小，不可能是答案，整段砍掉，`left = mid + 1`；
- `nums[mid] >= target`：答案只可能在 `mid` 或它左边（右边要么更大，要么即使相等也不是第一个），所以只砍右半边，把 `mid` 留着，`right = mid`。

注意第二种情况：**就算 `nums[mid] == target`，这一轮也不返回。** 因为左边可能还有相同的数，答案也许更靠左。用 `right = mid` 继续往左压，最后停下来的才是第一个 `>= target` 的位置。

用 `nums = [1, 3, 5, 5, 9]`、`target = 5` 走一遍，每一步对应图里的一行：

![图 1-17　排除法（一）](../images/fig-1-17.svg)

找第一个 ≥ target 的位置，留 mid、砍右边。

| 轮次 | left | right | mid | nums[mid] | 怎么走 | 新区间 |
|------|------|-------|-----|-----------|--------|--------|
| 1 | 0 | 4 | 2 | 5 | 5 >= 5，砍右半边，`right = mid` | `[0, 2]` |
| 2 | 0 | 2 | 1 | 3 | 3 < 5，砍左半边，`left = mid + 1` | `[2, 2]` |

`left == right == 2`，循环结束。检查一下，`nums[2]` 正好是 5，答案就是下标 2，也正是第一个 5。

换 `target = 6` 试试：数组里没有 6，但循环还是会停在「第一个 `>= 6` 的位置」，也就是下标 4（值为 9）。这时检查 `nums[4] != 6`，才知道要找的数不存在，返回 `-1`。

所以循环结束后一定要补一次验货：`return left if nums[left] == target else -1`。

```python
class Solution:
    def search(self, nums: List[int], target: int) -> int:
        left, right = 0, len(nums) - 1

        # 区间里还有至少 2 个元素时，一直砍掉一半
        while left < right:
            mid = left + (right - left) // 2
            if nums[mid] < target:
                left = mid + 1          # mid 和左边都 < target，整段砍掉
            else:
                right = mid             # mid 可能是答案，只砍右半边

        # 循环结束，left == right，只剩最后一个候选位置
        return left if nums[left] == target else -1
```

这段的三个细节：

1. 循环条件 `left < right`，不是 `<=`：区间只剩 1 个数时不用再砍，它就是候选答案。
2. 循环体只有 **两个** 分支：`== target` 的情况被并进了 `else`，因为相等时还要往左找。
3. 最后那格还没比过，所以结束时必须检查 `nums[left] == target`。

### 3.3 倒过来的排除法：留 mid、砍左边

3.2 的写法是：`mid` 有可能时，把右半边砍掉，区间变成 `[left, mid]`。

也可以完全对称地反过来：`mid` 有可能时，把左半边砍掉，区间变成 `[mid, right]`。这样最后停下来的是「最后一个小于等于 `target` 的位置」。

```python
class Solution:
    def search(self, nums: List[int], target: int) -> int:
        left, right = 0, len(nums) - 1

        while left < right:
            mid = left + (right - left + 1) // 2   # 注意：向上取整
            if nums[mid] > target:
                right = mid - 1          # mid 和右边都 > target，整段砍掉
            else:
                left = mid               # mid 可能是答案，只砍左半边

        return left if nums[left] == target else -1
```

还是用 `nums = [1, 3, 5, 5, 9]`、`target = 5` 走一遍，每一步对应图里的一行：

![图 1-18　排除法（二）](../images/fig-1-18.svg)

找最后一个 ≤ target 的位置，留 mid、砍左边。

| 轮次 | left | right | mid | nums[mid] | 怎么走 | 新区间 |
|------|------|-------|-----|-----------|--------|--------|
| 1 | 0 | 4 | 2 | 5 | 不大于 5，砍左半边，`left = mid` | `[2, 4]` |
| 2 | 2 | 4 | 3 | 5 | 不大于 5，砍左半边，`left = mid` | `[3, 4]` |
| 3 | 3 | 4 | 4 | 9 | 大于 5，砍右半边，`right = mid - 1` | `[3, 3]` |

结束时 `left == right == 3`，`nums[3] == 5`，返回下标 3，正好是最后一个 5。

对比一下两版的结果（3.2 返回 2，这里返回 3）会发现，两版代码只差两个地方：

- 比较方向相反：一版留下「第一个 `>= target`」，一版留下「最后一个 `<= target`」；
- `mid` 的取整方向相反：一版向下，一版向上。

第二点不是随便改的，改错就会死循环，下面马上讲。

### 3.4 死循环陷阱：区间必须真的变小

![图 1-19　死循环陷阱](../images/fig-1-19.svg)

写了 left = mid，mid 就必须向上取整。

不管怎么配对，只要每轮都把区间缩小，循环就一定能结束。死循环只会在一种情况下出现：**某一轮算完，区间跟原来一模一样。**

拿最短的两格区间 `[5, 6]` 来试（`left = 5, right = 6`），一眼就能看清：

| mid 的取法 | 算出的 mid | 走 `left = mid` | 走 `right = mid` |
|------------|-----------|-----------------|-----------------|
| 向下取整 `left + (right - left) // 2` | 5（左边那格） | `left` 还是 5，区间没变 → **死循环** | `right` 变 5，缩成 `[5, 5]` → 安全 |
| 向上取整 `left + (right - left + 1) // 2` | 6（右边那格） | `left` 变 6，缩成 `[6, 6]` → 安全 | `right` 还是 6，区间没变 → **死循环** |

规律很直白：`mid` 取到哪一格，就等于把这一格留在哪一边；只有另一条边界真的被推走，区间才会变小。

- 写 `left = mid`：要让 `left` 往前走，`mid` 就必须比 `left` 靠右，所以 **向上取整**；
- 写 `right = mid`：要让 `right` 往左退，`mid` 就必须比 `right` 靠左，所以 **向下取整**。

记成口诀：

> **见 `left = mid`，`mid` 向上取整；见 `right = mid`，`mid` 向下取整。**

四种常见组合列成表，照着配对就不会错：

| 分支写法 | 配合的 mid | 结果 |
|---------|-----------|------|
| `left = mid + 1`、`right = mid` | 向下取整 | 安全，区间一定缩小 |
| `right = mid - 1`、`left = mid` | 向上取整 | 安全，区间一定缩小 |
| `left = mid`（配 `right = mid - 1`） | 向下取整 | 死循环 |
| `right = mid`（配 `left = mid + 1`） | 向上取整 | 死循环 |

### 3.5 两种写法怎么选

| 对比项 | 直接法 | 排除法 |
|--------|--------|--------|
| 循环条件 | `left <= right` | `left < right` |
| 循环体分支 | 3 个（含命中返回） | 2 个（只排除半边） |
| 结束时 | 区间为空，直接返回 `-1` | 剩一个元素，需要再判断 |
| 适合场景 | 简单查找，数组元素不重复 | 找边界、找第一个 / 最后一个、元素可能不存在 |

一句话：**找得到找不到一目了然、只要返回一个下标，用直接法；要找左边界、右边界、第一个满足条件的位置，用排除法。**

## 4. 找第一个和最后一个位置

![图 1-20　重复元素怎么找边界](../images/fig-1-20.svg)

一堆重复的 2：最左边那个、最右边那个，分别怎么找。

数组里没有重复元素时，找到就是找到，返回下标就完事。但如果有重复元素，题目可能会问：**最左边那个 2 在哪？最右边那个 2 在哪？**

比如 `nums = [1, 2, 2, 2, 3]`，找 `2`，可能的答案有：

- 随便一个 2：下标 1、2、3 都行；
- 第一个 2：下标 1；
- 最后一个 2：下标 3。

思路还是二分，只改一个地方：**命中时先记下位置，但别急着返回，继续朝要找的方向走。**

```python
def find_first(nums, target):
    """找第一个等于 target 的位置，找不到返回 -1"""
    left, right = 0, len(nums) - 1
    ans = -1
    while left <= right:
        mid = left + (right - left) // 2
        if nums[mid] >= target:
            if nums[mid] == target:
                ans = mid           # 先记下这个位置
            right = mid - 1         # 继续往左找更早的
        else:
            left = mid + 1
    return ans


def find_last(nums, target):
    """找最后一个等于 target 的位置，找不到返回 -1"""
    left, right = 0, len(nums) - 1
    ans = -1
    while left <= right:
        mid = left + (right - left) // 2
        if nums[mid] <= target:
            if nums[mid] == target:
                ans = mid           # 先记下这个位置
            left = mid + 1          # 继续往右找更晚的
        else:
            right = mid - 1
    return ans
```

对照来看，两个函数只有两行不一样：

- 找第一个：命中后 `right = mid - 1`，把右边界往左压；
- 找最后一个：命中后 `left = mid + 1`，把左边界往右推。

这就是「命中不等于结束」，题目问的是哪一个，我们就朝哪一个方向继续找。

## 5. 二分答案：猜答案，再验算

![图 1-21　二分答案](../images/fig-1-21.svg)

不直接算答案，而是「猜答案 + 判断题」。

前面几道题，二分的对象是 **数组的下标**。还有一种用法，二分的对象是 **答案本身**：

> 答案落在一个范围里，而且「答案越大 / 越小，越容易满足条件」。那就二分猜答案，再用一个判断函数 `check()` 验算。

拿爱吃香蕉的珂珂（875）举例：有若干堆香蕉，每小时选一堆吃 `k` 根，要求 `H` 小时内吃完，求最小的 `k`。

- 答案范围：`k` 最小是 1，最大是 `max(piles)`；
- 判断函数：给一个 `k`，算一算要花几小时，不超过 `H` 小时就返回 `True`；
- 单调性：`k` 越大，吃得越快，越容易满足。

```python
def check(k):
    hours = 0
    for p in piles:
        hours += (p + k - 1) // k      # 向上取整：p / k 小时
    return hours <= H

lo, hi = 1, max(piles)                 # 答案所在的范围
while lo < hi:
    mid = lo + (hi - lo) // 2
    if check(mid):                     # 够快，试试还能不能更小
        hi = mid
    else:                              # 不够快，必须加大
        lo = mid + 1

return lo                              # 最小的可行 k
```

难点不在二分模板，而在 **写出正确的 `check()`**，以及确认「越大越容易满足」这个单调性。只要这两点成立，二分的写法就是固定的。

> 前面 1.2 节的 69 题（求平方根的整数部分）其实也是二分答案：`check(mid)` 就是判断 `mid * mid <= x`，找的是满足条件的最大 `mid`。本节练一练的 367 题则更直接：判断某个数是不是完全平方数。

## 6. 总结

| 问题 | 结论 |
|------|------|
| 选哪种区间 | 新人先统一用左闭右闭 `[left, right]` |
| 循环条件 | 直接法 `left <= right`；排除法 `left < right` |
| `mid` 怎么取 | 默认向下取整；出现 `left = mid` 就改向上取整 |
| 区间怎么缩 | 目标在右 `left = mid + 1`；目标在左 `right = mid - 1` |
| 找左边界 | 命中后记下，继续 `right = mid - 1` |
| 找右边界 | 命中后记下，继续 `left = mid + 1` |
| 二分答案 | 答案有范围 + 满足单调性，二分猜 + `check()` 验算 |
| 一句话检查 | 每轮区间必须变小，否则就是死循环 |

写二分不用背很多模板，只要在草稿纸上画一下区间：**每轮排除掉的是哪一半？剩下的区间还在变小吗？** 想清楚这两问，代码就不会错。

## 练一练

1. **[34. 在排序数组中查找元素的第一个和最后一个位置](../solutions/0034.md)**（中等）｜[力扣原题](https://leetcode.cn/problems/find-first-and-last-position-of-element-in-sorted-array/)
   - 题意：给一个升序数组和一个目标值，找出目标值开始和结束的下标。找不到就返回 `[-1, -1]`。
   - 示例：输入 `nums = [5,7,7,8,8,10], target = 8` → 输出 `[3,4]`
   - 提示：就是本节的两个函数各跑一遍：找第一个 `== target` 的位置和最后一个 `== target` 的位置。注意数组里可能没有 `target`，两个函数都要能返回 `-1`。
2. **[367. 有效的完全平方数](../solutions/0367.md)**（简单）｜[力扣原题](https://leetcode.cn/problems/valid-perfect-square/)
   - 题意：给一个正整数 `num`，判断它是不是某个整数的平方。比如 `16 = 4 × 4` 返回 `true`，`14` 返回 `false`。
   - 示例：输入 `num = 16` → 输出 `True`
   - 提示：在 `1` 到 `num` 之间二分找那个整数。`mid * mid < num` 就往右找，`mid * mid > num` 就往左找，相等直接返回 `true`，循环结束返回 `false`。

## 参考资料

- 【博文】[Learning-Algorithms-with-Leetcode - 第 3.1 节 二分查找算法](https://www.yuque.com/liweiwei1419/algo/wkmtx4)
- 【博文】[二分法的细节加细节 你真的应该搞懂！！！_小马的博客](https://blog.csdn.net/xiao_jj_jj/article/details/106018702)
- 【课程】[零起步学算法 - LeetBook - 二分查找的基本思想：减而治之](https://leetcode.cn/leetbook/read/learning-algorithms-with-leetcode/xsz9zc/)
- 【题解】[二分查找算法细节详解，顺便写了首诗 - LeetCode](https://leetcode.cn/problems/find-first-and-last-position-of-element-in-sorted-array/solution/er-fen-cha-zhao-suan-fa-xi-jie-xiang-jie-by-labula/)
