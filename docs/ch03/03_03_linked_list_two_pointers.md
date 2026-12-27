# 3.3 链表双指针

> 链表只能一路往后走，一个指针一次只能盯一个位置。很多题需要「同时知道两个位置」：中点在哪、倒数第 N 个在哪、有没有绕回圈里。办法很统一——**放两个指针一起走**，让它们的速度或起点不一样，就能算位置。

## 1. 三种双指针套路

![图 3-14　链表的三类双指针](../images/fig-3-14.svg)

起点不一致、步长不一致、分离双指针。

双指针就是在遍历时同时维护两个位置指针。按两个指针怎么配合，分成三类：

| 类型 | 两个指针怎么动 | 能解决什么 |
|------|----------------|------------|
| 起点不一致 | 快指针先走 n 步，然后一起走 | 找倒数第 n 个节点 |
| 步长不一致 | 慢指针 1 步、快指针 2 步 | 找中点、判断有没有环 |
| 分离双指针 | 一个走链表 A，一个走链表 B | 合并、比较两条链表 |

下面一个一个看。

## 2. 步长不一致：找中点

![图 3-15　快慢指针找中点](../images/fig-3-15.svg)

fast 走到末尾时，slow 正好停在中间的 3。

以 `1 → 2 → 3 → 4 → 5` 为例。`slow` 和 `fast` 都从头开始：

- 第 1 轮：`slow` 到 2，`fast` 到 3；
- 第 2 轮：`slow` 到 3，`fast` 到 5，下一步没法走两步了，停；
- 此时 `slow` 就在中点 3。

因为 `fast` 的速度是 `slow` 的两倍，它走到末尾时，`slow` 刚好走过一半。代码只要三行：

```python
class Solution:
    def middleNode(self, head):
        slow = fast = head
        while fast and fast.next:
            slow = slow.next        # 慢指针走 1 步
            fast = fast.next.next   # 快指针走 2 步
        return slow
```

循环条件 `while fast and fast.next` 要两个都写：`fast` 为 `None` 时取 `fast.next` 会报错；`fast.next` 为 `None` 时走不了两步，也得停。偶数个节点时（如 `1 → 2 → 3 → 4`），`slow` 最后停在第二个中间节点 3，正好符合题目「有两个中点返回第二个」的要求。

## 3. 起点不一致：删倒数第 N 个

![图 3-16　删除倒数第 2 个节点](../images/fig-3-16.svg)

fast 先走 2 步，再和 slow 同步前进；fast 走到 None 时 slow 停在 3，删掉它后面的 4。

要找倒数第 n 个节点，直接数长度要跑两遍。双指针可以 **只跑一遍**：

1. `fast` 先走 n 步，和 `slow` 拉开 n 步的差距；
2. 两个指针一起走，直到 `fast` 变成 `None`；
3. 这时 `slow` 正好停在 **倒数第 n 个节点的前一个**。

为什么？`fast` 走到终点时，比 `slow` 多走了 n 步，那么 `slow` 离终点也就还剩 n 步。

删除操作要改 `slow.next`，所以为了不特殊处理头节点，先加一个 dummy 哨兵：

```python
class Solution:
    def removeNthFromEnd(self, head, n):
        dummy = ListNode(-1)
        dummy.next = head
        slow, fast = dummy, head

        # fast 先走 n 步
        for _ in range(n):
            fast = fast.next

        # 一起走，直到 fast 为空
        while fast:
            slow = slow.next
            fast = fast.next

        # slow.next 就是要删的节点，跳过它
        slow.next = slow.next.next
        return dummy.next
```

注意 `slow` 从 `dummy` 出发而不是 `head`。这样 `slow` 最终停在「待删节点的前一个」；如果要删的恰好是头节点，`slow` 就停在 `dummy` 上，`dummy.next = dummy.next.next` 照样能删，不用另行判断。

## 4. 步长不一致：判断有没有环

![图 3-17　判断链表有没有环](../images/fig-3-17.svg)

有环时快慢指针一定会在环里相遇；无环时 fast 先走到 None。

如果链表里有个环，比如 `1 → 2 → 3 → 4 → 5` 且 `5` 的 next 指回 `3`，一直走永远到不了 `None`。这时让 `slow` 走 1 步、`fast` 走 2 步：

- **没有环**：`fast` 会先走到 `None`，循环结束，返回 `False`；
- **有环**：两个指针都进了环，`slow` 每次落后 1 步，`fast` 一定会在环里追上 `slow`，两者相等，返回 `True`。

```python
class Solution:
    def hasCycle(self, head):
        slow = fast = head
        while fast and fast.next:
            slow = slow.next
            fast = fast.next.next
            if slow == fast:      # 追上来了，有环
                return True
        return False
```

为什么一定有环才会相遇？没有环时快指针先到终点；有环时快指针每轮把和慢指针的距离拉近 1，距离迟早变成 0。这也是「龟兔赛跑」名字的由来。

## 5. 分离双指针：合并两个有序链表

![图 3-18　合并两个有序链表](../images/fig-3-18.svg)

每次挑两个头节点里较小的那个接到结果链后面，最后得到 1、1、2、3、4、4。

这一类的两个指针 **不在同一条链表上**：`list1`、`list2` 各一个，谁的值小就接走谁，然后它往后挪一步。

```python
class Solution:
    def mergeTwoLists(self, list1, list2):
        dummy = ListNode(-1)
        cur = dummy
        while list1 and list2:
            if list1.val <= list2.val:
                cur.next = list1
                list1 = list1.next
            else:
                cur.next = list2
                list2 = list2.next
            cur = cur.next

        # 剩下的整段接上
        cur.next = list1 if list1 else list2
        return dummy.next
```

每条链表最多被走一遍，时间复杂度 $O(m + n)$；只用几个指针，空间复杂度 $O(1)$。

## 6. 双指针速查表

![图 3-19　链表双指针速查表](../images/fig-3-19.svg)

找中点、删倒数第 n 个、判断环、合并有序链表，分别对应不同的指针配合方式。

| 问题 | 指针类型 | 关键动作 |
|------|----------|----------|
| 找中点 | 步长不一致 | slow 1 步、fast 2 步，fast 到末尾停 |
| 删倒数第 n 个 | 起点不一致 | fast 先走 n 步，再一起走 |
| 判断有没有环 | 步长不一致 | slow、fast 在环内相遇即有环 |
| 合并有序链表 | 分离双指针 | 比较两条链表的头，小的先接 |

## 7. 总结

| 要点 | 内容 |
|------|------|
| 为什么用双指针 | 一个指针只能知道一个位置，两个指针配合能「算」出相对位置 |
| 步长不一致 | 快的是慢的两倍，快的到头，慢的在中点；环内必相遇 |
| 起点不一致 | 快的先走 n 步，快的到头时慢的停在倒数第 n 个的前一个 |
| 分离双指针 | 各管一条链表，适合合并、比较 |
| 哨兵 dummy | 涉及删头节点时先加 dummy，代码不用分情况 |

## 练一练

**① [链表的中间结点](../solutions/0876.md)**（876，简单）｜[力扣原题](https://leetcode.cn/problems/middle-of-the-linked-list/)

题意：给一个单链表的头节点 `head`，返回链表的中间节点；如果有两个中间节点，返回第二个。例如 `[1,2,3,4,5]` 返回节点 3，`[1,2,3,4,5,6]` 返回节点 4。

示例：输入 `head = [1,2,3,4,5]` → 输出 `[3,4,5]`

提示：本节第 2 小节的快慢指针代码就是答案。自己再想一遍：为什么 `while` 条件要写 `fast and fast.next` 两个？

**② [删除链表的倒数第 N 个结点](../solutions/0019.md)**（19，中等）｜[力扣原题](https://leetcode.cn/problems/remove-nth-node-from-end-of-list/)

题意：给链表头节点 `head` 和整数 `n`，删除倒数第 `n` 个节点并返回头节点。例如 `[1,2,3,4,5]`、`n = 2` 返回 `[1,2,3,5]`。

示例：输入 `head = [1,2,3,4,5], n = 2` → 输出 `[1,2,3,5]`

提示：本节第 3 小节的 `dummy + 先走 n 步` 写法。注意想清楚 `slow` 为什么要从 `dummy` 出发，以及 `n = 1`（删尾节点）时会发生什么。
