# 3.6 队列

> 栈是「后进先出」，现实里还有另一种排队方式：先来的先办事。食堂打饭、银行叫号、打印机排队，都是先来先走。这种结构叫队列，它和栈正好反过来。

## 1. 队列是什么

**队列（Queue）** ：只允许在 **队尾** 插入、在 **队头** 删除的线性表，遵循 **先进先出（FIFO，First In First Out）** 。

![图 3-32　队列先进先出](../images/fig-3-32.svg)

队列是两端开口的通道：5、3、8 依次从右边队尾进入、从左边队头出去，新来的 2 只能排到队尾（第 4 位），要等前面三位都走了才轮到它。

几个名字：

- **队头（front）**：队伍最前面，只能从这里离开；
- **队尾（rear）**：队伍最后面，新元素只能从这里加入；
- **入队（enqueue）**：在队尾加一个元素；
- **出队（dequeue）**：从队头拿走一个元素。

队列的两个核心操作和栈一样都是 $O(1)$，区别只在「从哪头进出」。

## 2. 顺序队列：数组实现与假溢出

顺序队列用数组存元素，再用两个指针标记位置。本节约定：**front 指向队头元素，rear 指向下一个空位**。

![图 3-33　顺序队列的假溢出](../images/fig-3-33.svg)

队列画成两端开口的通道：元素从右边进、左边出；出队只是 front 后移，前面空出的格子没被回收，rear 一路走到通道外（= size）就报「满」，其实前面还空着两格。

基本规则：

- 队空：`front == rear`；
- 队满：`rear == size`；
- 入队：元素放到 `queue[rear]`，然后 `rear += 1`；
- 出队：取走 `queue[front]`，然后 `front += 1`。

```python
class SeqQueue:
    def __init__(self, size=6):
        self.size = size
        self.queue = [None] * size
        self.front = 0     # 指向队头元素
        self.rear = 0      # 指向下一个空位

    def is_empty(self):
        return self.front == self.rear

    def is_full(self):
        return self.rear == self.size

    def enqueue(self, value):
        if self.is_full():
            raise Exception('队列已满')
        self.queue[self.rear] = value
        self.rear += 1

    def dequeue(self):
        if self.is_empty():
            raise Exception('队列为空')
        value = self.queue[self.front]
        self.front += 1
        return value
```

看图 3-33 第二行就明白了：出队只是把 `front` 往后移，前面空出来的格子不会自动「回收」；`rear` 一直往前走，走到数组末尾就报「满」，其实前面还空着——这叫 **假溢出**。

## 3. 循环队列：把数组首尾接起来

![图 3-34　循环队列](../images/fig-3-34.svg)

通道两头接成一个环：下标走到末尾就绕回 0，1 号格故意空着用来区分队空和队满。

解决办法很简单：让 `rear` 和 `front` 走到末尾后 **绕回开头**，也就是每次移动都做取模运算：

- 入队：`queue[rear] = value`，然后 `rear = (rear + 1) % size`；
- 出队：取 `queue[front]`，然后 `front = (front + 1) % size`。

这样会出现一个麻烦：`front == rear` 既可能是空，也可能是满。最常用的办法是 **多留一个空格**：

- 实际申请 `size = 容量 + 1` 格的数组；
- 队空：`front == rear`；
- 队满：`(rear + 1) % size == front`。

```python
class CircularQueue:
    def __init__(self, capacity):
        self.size = capacity + 1       # 多留一格，用来区分空和满
        self.queue = [None] * self.size
        self.front = 0                 # 指向队头
        self.rear = 0                  # 指向下一个空位

    def is_empty(self):
        return self.front == self.rear

    def is_full(self):
        return (self.rear + 1) % self.size == self.front

    def enqueue(self, value):
        if self.is_full():
            raise Exception('队列已满')
        self.queue[self.rear] = value
        self.rear = (self.rear + 1) % self.size

    def dequeue(self):
        if self.is_empty():
            raise Exception('队列为空')
        value = self.queue[self.front]
        self.front = (self.front + 1) % self.size
        return value
```

图中 `front = 2`、`rear = 1`、`size = 5`：`(1 + 1) % 5 = 2 == front`，所以队列正好是满的，也说明下标 1 那一格就是为了判满而空着的。

## 4. 链式队列：不担心容量

![图 3-35　链式队列](../images/fig-3-35.svg)

同样是两端开口的通道，只是元素用指针串起来：front 指向队头、rear 指向队尾，新节点从右边队尾进，出队让队头的 5 从左边离开。

如果队列大小说不准，就用链表：入队接在尾节点后面，出队删掉头节点。

- 空队列：`front = rear = None`；
- 入队第一个元素：`front` 和 `rear` 都指向它；
- 入队：`rear.next = node`，`rear = node`；
- 出队：`value = front.value`，`front = front.next`；如果 `front` 变成 `None`，说明队列空了，`rear` 也要置为 `None`。

```python
class Node:
    def __init__(self, value):
        self.value = value
        self.next = None

class LinkedQueue:
    def __init__(self):
        self.front = None   # 队头节点
        self.rear = None    # 队尾节点

    def is_empty(self):
        return self.front is None

    def enqueue(self, value):
        node = Node(value)
        if self.rear is None:
            # 队列原来是空的
            self.front = self.rear = node
        else:
            self.rear.next = node
            self.rear = node

    def dequeue(self):
        if self.is_empty():
            raise Exception('队列为空')
        value = self.front.value
        self.front = self.front.next
        if self.front is None:     # 最后一个元素也走了
            self.rear = None
        return value
```

## 5. 用两个栈模拟队列

![图 3-36　两个栈模拟队列](../images/fig-3-36.svg)

in 栈只管进，out 栈只管出；out 空了就把 in 全部倒过去。

栈是后进先出，怎么让它变成先进先出？用 **两个栈**：

- `in` 栈负责「进」：所有 push 都压进 `in`；
- `out` 栈负责「出」：pop 时如果 `out` 不空，直接弹 `out`；如果 `out` 空了，把 `in` 里的元素一个个弹出并压进 `out`（顺序正好倒过来），再从 `out` 弹。

以 push 1、2、3 为例：`in` 栈从底到顶是 1、2、3。第一次 pop 时 `out` 为空，把 `in` 依次倒进 `out`，`out` 栈顶就变成了最早的 1，弹出 1；之后继续 pop，依次弹出 2、3。

```python
class MyQueue:
    def __init__(self):
        self.in_stack = []
        self.out_stack = []

    def push(self, x):
        self.in_stack.append(x)

    def _transfer(self):
        # out 为空时，把 in 全部倒过来
        while self.in_stack:
            self.out_stack.append(self.in_stack.pop())

    def pop(self):
        if not self.out_stack:
            self._transfer()
        return self.out_stack.pop()

    def peek(self):
        if not self.out_stack:
            self._transfer()
        return self.out_stack[-1]

    def empty(self):
        return not self.in_stack and not self.out_stack
```

每个元素最多被倒一次，所以均摊下来 push、pop 都是 $O(1)$，空间 $O(n)$。

## 6. 四种队列实现怎么选

![图 3-37　队列实现选择对比](../images/fig-3-37.svg)

顺序队列只适合学习；循环队列适合大小固定；链式队列适合大小不定；双栈队列用于「用栈模拟」。

| 实现方式 | 空间利用 / 特点 | 入队 | 出队 | 适合 |
|----------|----------------|------|------|------|
| 顺序队列（数组） | 差，rear 到头会假溢出 | $O(1)$ | $O(1)$ | 只适合学习 |
| 循环队列（取模） | 好，多留 1 格区分空满 | $O(1)$ | $O(1)$ | 大小固定 |
| 链式队列（链表） | 好，按需申请，不用判满 | $O(1)$ | $O(1)$ | 大小不确定 |
| 双栈队列（in/out） | 好，用一个栈倒给另一个 | 均摊 $O(1)$ | 均摊 $O(1)$ | 232 用栈模拟 |

实际写题时，Python 直接用 `collections.deque`（双端队列）就行：`append` 入队、`popleft` 出队，都是 $O(1)$，底层就按循环数组的思路实现。

## 7. 总结

| 要点 | 内容 |
|------|------|
| 核心特性 | 队尾进、队头出，先进先出（FIFO） |
| 顺序队列的问题 | front 和 rear 只增不减，会假溢出 |
| 循环队列 | 指针用取模绕圈，多留一格区分空和满 |
| 链式队列 | 头尾两个指针，不固定容量 |
| 双栈队列 | 一个栈进、一个栈出，倒一次顺序就正了 |

## 练一练

**① [最近的请求次数](../solutions/0933.md)**（933，简单）｜[力扣原题](https://leetcode.cn/problems/number-of-recent-calls/)

题意：每次 `ping(t)` 会记录一个时间 `t`（严格递增），返回过去 `3000` 毫秒内（含 `t - 3000`）一共 ping 了多少次。例如依次 ping 1、100、3001、3002，返回值是 1、2、3、3。

示例：依次 `ping(1)`、`ping(100)`、`ping(3001)`、`ping(3002)` → 返回 `1`、`2`、`3`、`3`

提示：用一个队列存所有 ping 的时间，每次新时间来就入队；只要队头的时间小于 `t - 3000`，就不断从队头弹出。最后队列长度就是答案。用 `deque` 写起来最短。

**② [用栈实现队列](../solutions/0232.md)**（232，简单）｜[力扣原题](https://leetcode.cn/problems/implement-queue-using-stacks/)

题意：用两个栈实现一个队列，支持 `push(x)`、`pop()`、`peek()`、`empty()`。

示例：依次 `push(1)`、`push(2)`、`peek()` → `1`、`pop()` → `1`、`empty()` → `false`

提示：就是本节第 5 小节的 `MyQueue`。注意 `peek`、`pop` 之前都要先判断 `out` 栈是否为空，空的话先把 `in` 倒过来。
