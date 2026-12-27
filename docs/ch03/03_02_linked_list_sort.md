# 3.2 链表排序

> 上一章学的排序都在数组上，靠的是「按下标直接访问」。可链表没有下标，想找第 5 个节点只能从头走 5 步。于是同样叫「归并排序」，在链表上写法完全不同，速度却一点不差。

## 1. 链表排序为什么不一样

![图 3-08　数组和链表的访问方式](../images/fig-3-08.svg)

数组能按索引一步跳到任意位置，链表只能从 head 沿着 next 一个个走。

回想第 2 章的排序算法，很多都依赖「随机访问」：

- **希尔排序** 要拿第 `i` 个和第 `i + gap` 个比较，链表中跳到 `i + gap` 得走 `gap` 步；
- **堆排序** 靠下标 `2*i + 1` 找左右孩子，链表上没有下标；
- **快速排序** 要直接取中间位置的元素做基准，也不方便。

链表真正顺手的只有两件事：**顺着 next 走**、**改指针**。所以链表排序最常用的是两种：

| 排序算法 | 为什么适合链表 |
|----------|----------------|
| 插入排序 | 只需要顺着走，把节点插到已排序部分的正确位置 |
| 归并排序 | 只需要「断开」和「合并」，全程不用下标，还能做到 $O(n \log n)$ |

## 2. 链表插入排序

![图 3-09　链表插入排序](../images/fig-3-09.svg)

sorted_tail 指向已排好部分的尾巴，cur 指向待插入节点；3 比 4 小时插到 2 和 4 之间。

思路和数组插入排序一样：链表分成「已排好」和「还没排」两段，每次从还没排的部分拿出第一个节点 `cur`，插到已排好部分的正确位置。

几个指针各管一件事：

- `dummy`：哨兵节点，接在整条链表最前面，方便从头查找插入位置；
- `sorted_tail`：已排好部分的最后一个节点；
- `cur`：当前要插入的节点。

分两种情况：

1. `cur.val >= sorted_tail.val`：`cur` 比已排好的最后一个还大，本来就在正确位置，直接把 `sorted_tail` 往后挪一位；
2. 否则，从 `dummy` 出发往后找，找到第一个比 `cur` 大的节点，把 `cur` 插到它前面。

```python
class Solution:
    def insertionSort(self, head):
        if not head or not head.next:
            return head

        dummy = ListNode(-1)          # 哨兵节点，挂在链表最前面
        dummy.next = head
        sorted_tail = head            # 已排好部分的尾巴
        cur = head.next               # 当前待插入节点

        while cur:
            if sorted_tail.val <= cur.val:
                # 已经有序，已排好部分往后扩一位
                sorted_tail = sorted_tail.next
            else:
                # 从头找插入位置：第一个比 cur 大的节点的前一个
                prev = dummy
                while prev.next.val <= cur.val:
                    prev = prev.next

                # 把 cur 从原位置摘下来
                sorted_tail.next = cur.next
                # 插到 prev 后面
                cur.next = prev.next
                prev.next = cur

            # 继续处理下一个待插入节点
            cur = sorted_tail.next

        return dummy.next

    def sortList(self, head):
        return self.insertionSort(head)
```

插入排序最好情况（链表本来就接近有序）只要 $O(n)$，但平均和最坏都是 $O(n^2)$，数据一多就慢。

## 3. 链表归并排序：先断开，再合并

归并排序分两步：**把链表拆成两半**，**把两个有序链表合成一个**。这两步在链表上都不需要下标。

### 3.1 找中点，断开

![图 3-10　快慢指针找中点](../images/fig-3-10.svg)

fast 走到头时 slow 停在前半段末尾，把 slow.next 置为 None 就断成了两半。

用快慢指针找中点：`slow` 每次走 1 步，`fast` 每次走 2 步。`fast` 走到末尾时，`slow` 刚好停在前半段的最后一个节点。这时执行 `slow.next = None`，链表就分成了两半。

```python
slow, fast = head, head.next
while fast and fast.next:
    slow = slow.next
    fast = fast.next.next

left_head = head          # 左半段：head 到 slow
right_head = slow.next    # 右半段：slow.next 到末尾
slow.next = None          # 断开！
```

### 3.2 合并两个有序链表

![图 3-11　合并两个有序链表](../images/fig-3-11.svg)

L 和 R 各拿出自己的头节点比较，谁小谁接到结果链后面，相等时先拿 L。

合并用 dummy 哨兵最省事：`cur` 指向结果链的尾巴，每次比较 `left` 和 `right` 的值，把较小的那个接上去，然后它自己往后移一步。一条链空了，把另一条剩下的整段挂上去：

```python
def merge(left, right):
    dummy = ListNode(-1)
    cur = dummy
    while left and right:
        if left.val <= right.val:      # 相等取左边，保证稳定
            cur.next = left
            left = left.next
        else:
            cur.next = right
            right = right.next
        cur = cur.next

    # 谁还有剩，就整段接上
    cur.next = left if left else right
    return dummy.next
```

`left.val <= right.val` 里的等号很重要：值相等时先拿左边的，左边原本在前面的相对顺序就不会被打乱，所以归并排序是 **稳定** 的。

### 3.3 一直拆到只剩一个节点

![图 3-12　链表归并排序全貌](../images/fig-3-12.svg)

4、2、3、1 一路拆成单个节点，再两两合并，最后得到 1、2、3、4。

递归的过程就是：只要链表还有一个以上节点，就找中点断开，分别递归排好左、右两半，再合并：

```python
def merge_sort(head):
    # 只剩 0 个或 1 个节点，不用排序
    if not head or not head.next:
        return head

    # 快慢指针找中点
    slow, fast = head, head.next
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next

    # 从中间断开，分成两条链
    left_head, right_head = head, slow.next
    slow.next = None

    # 分别排好，再合并
    return merge(merge_sort(left_head), merge_sort(right_head))
```

以图中的 `4 → 2 → 3 → 1` 为例：

1. 第一次拆成 `4 → 2` 和 `3 → 1`；
2. 各自再拆成 `4`、`2` 和 `3`、`1`；
3. 两两合并，得到 `2 → 4` 和 `1 → 3`；
4. 最后合并成 `1 → 2 → 3 → 4`。

## 4. 复杂度与稳定性

| 指标 | 插入排序 | 归并排序 |
|------|----------|----------|
| 最好时间 | $O(n)$ | $O(n \log n)$ |
| 平均时间 | $O(n^2)$ | $O(n \log n)$ |
| 最坏时间 | $O(n^2)$ | $O(n \log n)$ |
| 额外空间 | $O(1)$ | $O(\log n)$（递归栈） |
| 稳定性 | 稳定 | 稳定 |

归并排序每次把链表对半拆，一共拆 $\log n$ 层；每层合并要把 $n$ 个节点走一遍，所以总时间是 $O(n \log n)$。同时它只改指针，不需要额外数组，这就是它在链表上的最大优势。

## 5. 插入排序 vs 归并排序

![图 3-13　插入排序和归并排序对比](../images/fig-3-13.svg)

插入排序简单但 $O(n^2)$，归并排序稍复杂但 $O(n \log n)$，数据多时选归并。

- **小数据、基本有序**：用插入排序，代码短、常数小；
- **大数据、要求快**：用归并排序，$O(n \log n)$ 才扛得住；
- **面试和刷题**：链表排序标准答案就是归并排序，重点练「找中点断开」和「合并两个有序链」两个动作。

## 6. 总结

| 要点 | 内容 |
|------|------|
| 为什么选归并 | 链表不能随机访问，归并只需要断开和合并指针 |
| 找中点 | 慢指针 slow 走 1 步、快指针 fast 走 2 步，断开 slow.next |
| 合并 | dummy 哨兵 + 比大小接链，相等取左保证稳定 |
| 复杂度 | 插入 $O(n^2)$，归并 $O(n \log n)$，两者都稳定 |

## 练一练

**① [排序链表](../solutions/0148.md)**（148，中等）｜[力扣原题](https://leetcode.cn/problems/sort-list/)

题意：给你一个链表的头节点 `head`，请按升序排列并返回排序后的链表。

示例：输入 `head = [4,2,1,3]` → 输出 `[1,2,3,4]`

提示：要求 $O(n \log n)$，直接用本节的归并排序：快慢指针找中点断开 → 递归排左右 → 合并两个有序链表。注意递归终止条件是 `not head or not head.next`。

**② [重排链表](../solutions/0143.md)**（143，中等）｜[力扣原题](https://leetcode.cn/problems/reorder-list/)

题意：链表 `L0 → L1 → L2 → L3 → L4` 要重排成 `L0 → L4 → L1 → L3 → L2`。

示例：输入 `head = [1,2,3,4]` → 输出 `[1,4,2,3]`

提示：分三步——用快慢指针找中点并断开成前后两半；把后半段反转；把前后两半交替合并。正好把本节和 3.1、3.3 的指针操作串起来用。
