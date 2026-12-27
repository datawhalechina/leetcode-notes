# 3.1 链表基础

> 数组按下标找元素很快，但要在中间插一个数，就得把后面所有元素往后挪。链表换了个思路：不用一整块连续的内存，而是把每个数装进一个小盒子，再用一根「线」把盒子串起来。想插一个数？剪开一处线、接上新盒子就行，后面的盒子一个都不用动。

## 1. 链表是什么

**链表（Linked List）** ：一种线性表。它把每个数据元素装进一个独立的「链节点」，节点之间用指针串起来，前一个节点记住后一个节点在哪儿。

| 对比项 | 数组 | 链表 |
|--------|------|------|
| 内存位置 | 一整块连续内存 | 随便哪里，不必相邻 |
| 找第 i 个 | 直接按下标，$O(1)$ | 只能从头一个个走，$O(n)$ |
| 中间插入 / 删除 | 后面元素整体挪，$O(n)$ | 改一两根指针，$O(1)$（已经走到位置时） |
| 额外开销 | 没有 | 每个节点多存一个指针 |

一句话记住：**数组擅长「按位置取」，链表擅长「在中间改」**。需要频繁插入、删除时，链表更合适。

## 2. 一个节点长什么样

![图 3-01　单链表的节点结构](../images/fig-3-01.svg)

每个节点存「数据」和指向下一个节点的 next 指针，head 指向第一个节点。

单链表的每个节点有两部分：

- **数据域**：存真正的值；
- **next 指针**：存下一个节点的位置。最后一个节点的 `next` 是 `None`，表示「后面没人了」；
- **head**：一个指针，永远指向第一个节点。只要抓住 `head`，整条链都能顺着找到。

所以想遍历链表，标准写法就是「抓住 head，一路 `cur = cur.next`，直到 `cur` 变成 `None`」：

```python
cur = head
while cur:
    print(cur.val)
    cur = cur.next
```

## 3. 单链表、双向链表、循环链表

![图 3-02　三种链表的区别](../images/fig-3-02.svg)

单链表只有 next，双向链表多一个 prev，循环链表的尾节点指回头节点。

- **单链表**：每个节点只有一个 `next`，只能往后走；
- **双向链表（Doubly Linked List）** ：节点多一个 `prev` 指针，能往前走也能往后走，删节点时不用特意找前一个；
- **循环链表（Circular Linked List）** ：尾节点的 `next` 不指向 `None`，而是指回头节点，整条链围成一个圈。

用 Python 定义节点类很简单：

```python
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val      # 数据域：节点的值
        self.next = next    # next 指针：指向下一个节点
```

## 4. 创建一条链表

![图 3-03　创建链表三步](../images/fig-3-03.svg)

用 cur 盯住当前尾节点，每来一个新节点就接到 cur.next 后面。

把链表和它的操作装进一个 `LinkedList` 类里，`self.head` 记头指针（后面查找、插入、删除都写成它的方法）。用 `[3, 7, 1]` 创建一条链表，步骤很固定：

1. 用第一个数 `3` 建头节点，`self.head` 指向它，`cur` 也指向它（`cur` 负责盯住当前的尾巴）；
2. 新建节点 `7`，接到 `cur.next`，再把 `cur` 移到 `7`；
3. 新建节点 `1`，接到 `cur.next`，再把 `cur` 移到 `1`。结束。

```python
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val      # 数据域：节点的值
        self.next = next    # next 指针：指向下一个节点


class LinkedList:
    def __init__(self):
        self.head = None            # 头指针，空链表时为 None

    # 创建链表：用 data 里的元素依次建节点，串成一条链
    def create(self, data):
        self.head = None
        if not data:
            return None
        self.head = ListNode(data[0])   # 第一个元素做头节点
        cur = self.head                 # cur 盯住当前尾节点
        for val in data[1:]:
            cur.next = ListNode(val)    # 新节点接到尾巴后面
            cur = cur.next              # cur 走到新的尾巴
        return self.head
```

`linked = LinkedList(); linked.create([3, 7, 1])` 之后，`linked.head` 就指向第一个节点 `3`。整个过程每个数只处理一次，时间复杂度 $O(n)$。

## 5. 查找节点

![图 3-04　查找值为 9 的节点](../images/fig-3-04.svg)

从 head 出发逐个比较，走到值相等的节点就返回。

链表不能一步跳到第 i 个节点，只能从 `self.head` 出发一路比较。给 `LinkedList` 再加一个 `find` 方法：

```python
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val      # 数据域：节点的值
        self.next = next    # next 指针：指向下一个节点


class LinkedList:
    def __init__(self):
        self.head = None
    # create 见第 4 节

    # 查找节点：返回值等于 val 的节点，找不到返回 None
    def find(self, val):
        cur = self.head
        while cur:
            if cur.val == val:
                return cur       # 找到了，返回这个节点
            cur = cur.next       # 没找到，继续往后走
        return None              # 走完都没找到
```

调用 `linked.find(7)`，就返回值为 `7` 的那个节点。`cur` 每走一步就是一个节点，所以最坏情况下要走 $n$ 步，时间复杂度 $O(n)$。

## 6. 插入节点

**插入节点**：在链表的第 $i$ 个位置前插入一个值为 $val$ 的新节点。位置从 1 开始数：$i = 1$ 是插在头节点前面，$i = n + 1$ 是插在最后一个节点后面。

![图 3-05　在第 3 个位置前插入节点](../images/fig-3-05.svg)

先找前驱 7，让新节点的 next 接上 1，再让 7 的 next 改指新节点。

以 `[3, 7, 1, 9]` 的第 `3` 个位置（节点 `1` 前面）插入 `5` 为例，插入分两步：

1. **先找前驱**：从 `head` 走到第 $i - 1$ 个节点（这里是第 2 个节点 `7`），叫它 `cur`；
2. **改指针**：
   - `new.next = cur.next`：让新节点的 `next` 指向原来的第 $i$ 个节点 `1`；
   - `cur.next = new`：让前驱 `7` 的 `next` 指向新节点。

**顺序不能反**。如果先写 `cur.next = new`，后面的 `1` 就丢了——原本只有 `cur.next` 记着它，改掉之后就再也找不回来。所以口诀是：**先接后面，再改前面**。

**如果是插在尾部呢？** 比如在 `[3, 7, 1, 9]` 最后再插一个 `5`，就是第 $i = n + 1 = 5$ 个位置前（最后一个节点 `9` 的后面）。这时前驱 `cur` 走到最后一个节点 `9`，它的 `cur.next` 正好是 `None`：

- 第 1 步 `node.next = cur.next` 就是 `node.next = None`，新节点 `5` 成为新的尾节点；
- 第 2 步 `cur.next = node`，让 `9` 的 `next` 指向 `5`。

所以 **尾部插入和中间插入是同一套代码**，不需要单独分支：`node.next = cur.next` 在中间指向后继节点，在尾部就指向 `None`，正好都成立。要注意的是 $i$ 最多到 $n + 1$：如果传 $i = n + 2$，循环走到最后一个节点后 `cur` 会变成 `None`，代码会返回 `'Error'`，不会插到越界的位置。空链表时也只能用 $i = 1$，走的是改 `head` 的那条分支。

插入也写成 `LinkedList` 的方法 `insert_at(self, index, val)`，其中有三处容易写错的细节，下面的代码已经处理好了：

```python
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val      # 数据域：节点的值
        self.next = next    # next 指针：指向下一个节点


class LinkedList:
    def __init__(self):
        self.head = None
    # create、find 见第 4、5 节

    # 插入节点：在第 index 个位置前插入值为 val 的新节点（index 从 1 开始）
    def insert_at(self, index, val):
        if index < 1:                       # index 不合法
            return 'Error'
        if index == 1:                      # 情况 1：插在头节点前面，要改 head
            node = ListNode(val)
            node.next = self.head
            self.head = node
            return

        # 情况 2：从第 1 个节点出发，找到第 index - 1 个节点（前驱 cur）
        cur, count = self.head, 1
        while cur and count < index - 1:
            cur = cur.next
            count += 1
        if cur is None:                     # index 越界：链表不够长，没找到前驱
            return 'Error'

        node = ListNode(val)
        node.next = cur.next                # 第 1 步：先接后面（在尾部时正好接 None）
        cur.next = node                     # 第 2 步：再改前面
```

上面代码处理好的三处细节：

1. `cur` 初始就指第 1 个节点，所以 `count` 也从 1 开始；若从 0 开始还写 `count < index - 1`，`cur` 会多走一步，停在第 $i$ 个节点上，结果插到了第 $i + 1$ 个位置前；
2. 不用把「尾部插入」和「中间插入」分成两个分支：`node.next = cur.next` 在 `cur` 是尾节点时就是 `node.next = None`，两句就能统一处理；
3. 先判越界再创建节点，`index` 太大时直接返回 `'Error'`，不会多建一个没用的节点。

找第 $i - 1$ 个节点要从头走 $i - 1$ 步，是 $O(n)$；指针一旦走到位置，插入只要 $O(1)$。所以按位置插入整体是 $O(n)$。另外注意 $i = 1$ 时没有前驱，只能改 `head`，代码里要单独判断（第 7 节会用 dummy 哨兵把这个判断省掉）。

## 7. 删除节点

**删除节点**：删除链表中第 $i$ 个节点（位置同样从 1 开始数）。

![图 3-06　删除第 3 个节点](../images/fig-3-06.svg)

先让 cur 停在 1 的前驱 7 上，再让 7 的 next 跳过 1 直接指向 9。

删除链表中的第 `3` 个节点（值 `1`），也分两步走：第 1 步从 `head` 走到第 $i - 1$ 个节点（前驱 `7`），让 `cur` 停在它上面；第 2 步才真正改指针，让 `cur.next` 跳过 `1` 指向它后面的节点 `9`。不管第几步，改的始终只有这一根指针：

给同一个类再加一个删除方法，找前驱的写法和插入完全一样，只是最后改的是 `cur.next`：

```python
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val      # 数据域：节点的值
        self.next = next    # next 指针：指向下一个节点


class LinkedList:
    def __init__(self):
        self.head = None
    # create、find、insert_at 见第 4～6 节

    # 删除节点：删除链表中第 index 个节点（index 从 1 开始）
    def delete_at(self, index):
        if index < 1 or self.head is None:
            return 'Error'
        if index == 1:                         # 删除头节点，要改 head
            self.head = self.head.next
            return

        # 找到第 index - 1 个节点（待删节点的前驱 cur）
        cur, count = self.head, 1
        while cur and count < index - 1:
            cur = cur.next
            count += 1
        if cur is None or cur.next is None:    # index 越界：没有第 index 个节点
            return 'Error'

        cur.next = cur.next.next               # 跳过待删节点
```

原来的 `1` 没有任何节点指向它，它就不在链上了（Python 会自动回收这块内存）。

**dummy 哨兵节点**：如果删的正好是第 1 个节点（头节点），就得改 `head`，和删除中间节点的代码不一样。常见做法是在真正的头节点前面加一个「假的头节点」`dummy`，值随便填（图里填了 `-1`），它不存有效数据，只负责让所有真实节点都「有前一个节点」：

```python
dummy = ListNode(-1)
dummy.next = self.head     # dummy 站在真正头节点前面
# 从 dummy 出发走 index - 1 步，cur 正好停在第 index 个节点的前驱上；
# 删除任何位置（包括第 1 个）都用同一句 cur.next = cur.next.next
```

![图 3-07　dummy 哨兵节点](../images/fig-3-07.svg)

在真正的头节点前放一个值为 -1 的假节点，让头节点也有前驱。

这样头节点、中间节点、尾节点可以共用同一套删除代码，不用写 if 判断。

## 8. 链表的复杂度与特点

| 操作 | 时间复杂度 | 说明 |
|------|-----------|------|
| 按位置查找 | $O(n)$ | 只能从头顺着 next 走 |
| 按值查找 | $O(n)$ | 逐个比较 |
| 已知位置插入 | $O(1)$ | 只改两根指针 |
| 已知位置删除 | $O(1)$ | 只改一根指针 |
| 创建 / 遍历 | $O(n)$ | 每个节点处理一次 |

**优点**：不用预先申请一大块内存，插删灵活，长度可以动态变化。
**缺点**：不能随机访问，查找慢；每个节点多存指针，空间开销比数组大。

## 9. 总结

| 要点 | 内容 |
|------|------|
| 节点结构 | 数据域 + next 指针 |
| 核心操作 | 创建、查找、插入、删除，都靠改 next |
| 插入口诀 | 先接后面（new.next = cur.next），再改前面（cur.next = new） |
| dummy 哨兵 | 让头节点也有「前一个节点」，省掉边界判断 |
| 复杂度 | 查找 $O(n)$，已知位置插删 $O(1)$ |

## 练一练

**① [反转链表](../solutions/0206.md)**（206，简单）｜[力扣原题](https://leetcode.cn/problems/reverse-linked-list/)

题意：给你一条单链表的头节点 `head`，把链表反转后返回新的头节点。例如 `1 → 2 → 3 → 4 → 5` 反转成 `5 → 4 → 3 → 2 → 1`。

示例：输入 `head = [1,2,3,4,5]` → 输出 `[5,4,3,2,1]`

提示：用三个指针 `prev`、`cur`、`next`。每次先记住 `cur.next`，再把 `cur.next` 指向 `prev`，然后三个指针一起往后挪一步。走完时 `prev` 就是新的头节点。

**② [两数相加](../solutions/0002.md)**（2，中等）｜[力扣原题](https://leetcode.cn/problems/add-two-numbers/)

题意：两个非空链表分别表示两个非负整数，数字是 **倒着存** 的（个位在头节点）。例如 `2 → 4 → 3` 表示 342。把两数相加，返回同样倒着存的结果链表。

示例：输入 `l1 = [2,4,3], l2 = [5,6,4]` → 输出 `[7,0,8]`

提示：像小学竖式加法一样，从两个链表的头节点一起往后走，逐位相加并记录进位 `carry`；一个链表走完了就当作 0 继续加，最后如果还有进位，再补一个值为 1 的节点。用 dummy 哨兵接结果，返回 `dummy.next`。
