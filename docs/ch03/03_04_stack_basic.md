# 3.4 栈

> 链表可以随便在中间插删，但有些时候我们只想在「同一头」操作：最后放进去的，最先拿出来。这种结构叫栈——就像摞盘子，只能从最上面拿，也只能往最上面放。

## 1. 栈是什么

**栈（Stack）** ：一种只允许在 **一端** 插入和删除的线性表。

![图 3-20　栈的后进先出](../images/fig-3-20.svg)

3、7、1 依次从上面压入、从上面取出，出来的顺序正好反过来是 1、7、3。

几个名字记一下：

- **栈顶（top）**：能放能拿的那一端；
- **栈底（bottom）**：封死的那一端；
- **空栈**：一个元素都没有；
- **后进先出（LIFO，Last In First Out）** ：最后放进去的元素，最先被取出来。

栈只有三种常用操作：

| 操作 | 做什么 |
|------|--------|
| 入栈 push | 在栈顶放一个新元素 |
| 出栈 pop | 拿走并返回栈顶元素 |
| 看栈顶 peek | 只看看栈顶是谁，不拿走 |

## 2. 入栈和出栈

![图 3-21　push 与 pop](../images/fig-3-21.svg)

两个动作都只动栈顶：push 从上方压入、top 上移；pop 从上方拿走、top 下移。

- **push(5)**：把 5 放到最上面，栈顶指针跟着上移一位；
- **pop()**：把最上面的 5 拿走，栈顶指针下移一位。

只能动栈顶，所以入栈、出栈都只要一步，时间复杂度都是 $O(1)$。

## 3. 顺序栈：用数组实现

![图 3-22　顺序栈](../images/fig-3-22.svg)

数组从下往上存元素，top 指向栈顶；新元素放到 top + 1，弹出从 top 处拿走。

顺序栈就是「数组 + 一个 top 下标」：

- 空栈时 `top = -1`；
- 入栈：`top` 加 1，把元素放进 `stack[top]`；
- 出栈：取走 `stack[top]`，`top` 减 1；
- 栈满：`top == size - 1`；栈空：`top == -1`。

```python
class Stack:
    def __init__(self, size=100):
        self.stack = []      # 用列表存元素
        self.size = size     # 最大容量
        self.top = -1        # 栈顶下标，-1 表示空栈

    def is_empty(self):
        return self.top == -1

    def is_full(self):
        return self.top + 1 == self.size

    def push(self, value):
        if self.is_full():
            raise Exception('栈已满')
        self.stack.append(value)
        self.top += 1

    def pop(self):
        if self.is_empty():
            raise Exception('栈为空')
        value = self.stack.pop()
        self.top -= 1
        return value

    def peek(self):
        if self.is_empty():
            raise Exception('栈为空')
        return self.stack[self.top]
```

## 4. 链式栈：用链表实现

![图 3-23　链式栈](../images/fig-3-23.svg)

把链表的头当成栈顶画在最上面，push(5) 把新节点 5 压到最上面成为新栈顶，pop() 再把 5 从最上面拿走，top 回到 3。

数组实现要事先定好容量，满了就得扩容。改用链表，就不用担心容量：**把链表头当栈顶**。

- `top` 指向头节点；
- 入栈：新建节点，接到 `top` 前面，`top` 指向新节点；
- 出栈：返回 `top` 的值，`top` 往后移一位。

```python
class Node:
    def __init__(self, value):
        self.value = value
        self.next = None

class LinkedStack:
    def __init__(self):
        self.top = None      # 栈顶指针，指向链表头

    def is_empty(self):
        return self.top is None

    def push(self, value):
        node = Node(value)
        node.next = self.top   # 新节点接在原来的栈顶前面
        self.top = node        # 新节点成为新的栈顶

    def pop(self):
        if self.is_empty():
            raise Exception('栈为空')
        value = self.top.value
        self.top = self.top.next   # 栈顶后移，原栈顶被丢弃
        return value

    def peek(self):
        if self.is_empty():
            raise Exception('栈为空')
        return self.top.value
```

两种实现的对比：

| 特性 | 顺序栈 | 链式栈 |
|------|--------|--------|
| 底层结构 | 数组 | 链表 |
| 容量 | 固定，可能浪费或需要扩容 | 动态增长 |
| 额外开销 | 少 | 每个节点多一个 next 指针 |
| 入栈 / 出栈 | $O(1)$ | $O(1)$ |

## 5. 经典应用一：括号匹配

![图 3-24　用栈检查括号匹配](../images/fig-3-24.svg)

左括号从上面压入，右括号只看栈顶，配上了就弹出；六步走完栈又变空。

括号必须「就近配对」：最后出现的左括号，要最先被它的右括号闭合——这不就是后进先出吗？

用栈的规则：

1. 读到左括号 `(`、`[`、`{`：入栈；
2. 读到右括号：看栈顶是不是对应的左括号。是就弹出；不是、或者栈已经空了，直接返回 `False`；
3. 全部读完，栈为空才是有效括号（还有左括号没配对也不行）。

比如 `{([])}` 六步走完栈空了，有效；而 `([)]` 读到 `)` 时栈顶是 `[`，类型不对，直接返回 `False`。

```python
class Solution:
    def isValid(self, s: str) -> bool:
        if len(s) % 2 == 1:     # 长度是奇数，肯定配不成对
            return False
        stack = []
        pairs = {')': '(', ']': '[', '}': '{'}
        for ch in s:
            if ch in '([{':
                stack.append(ch)          # 左括号入栈
            else:
                # 栈空了，或者栈顶不是对应的左括号
                if not stack or stack[-1] != pairs[ch]:
                    return False
                stack.pop()               # 配对成功，弹出
        return len(stack) == 0            # 全配完栈应为空
```

每个字符只进栈、出栈一次，时间复杂度 $O(n)$，空间复杂度 $O(n)$。

## 6. 经典应用二：表达式求值

![图 3-25　用栈算 3 + 2 * 2](../images/fig-3-25.svg)

3、2 依次入栈；遇到乘号后，栈顶的 2 和下一个 2 相乘得 4 再压回栈顶，最后求和得 7。

计算 `3 + 2 * 2` 时，乘除先算。用一个栈存「算好的数字」，遇到乘除就地和栈顶结合：

- 遇到数字，先看它前面的运算符：
  - `+`：数字直接入栈；
  - `-`：数字取负后入栈；
  - `*`：弹出栈顶，和当前数字相乘，结果再入栈；
  - `/`：弹出栈顶，除以当前数字，结果再入栈。
- 最后把栈里所有数加起来，就是答案。

```python
class Solution:
    def calculate(self, s: str) -> int:
        stack = []
        op = '+'               # 上一个运算符，初始当作加号
        index = 0
        size = len(s)
        while index < size:
            if s[index] == ' ':
                index += 1
                continue
            if s[index].isdigit():
                # 连续读出一个完整的数字
                num = 0
                while index < size and s[index].isdigit():
                    num = num * 10 + int(s[index])
                    index += 1
                if op == '+':
                    stack.append(num)
                elif op == '-':
                    stack.append(-num)
                elif op == '*':
                    stack.append(stack.pop() * num)
                elif op == '/':
                    # 向零取整，符合题意
                    stack.append(int(stack.pop() / num))
                continue           # 注意 digit 分支里已经移动过 index
            else:
                op = s[index]      # 遇到运算符，记下来
                index += 1
        return sum(stack)
```

以 `3 + 2 * 2` 走一遍图里的过程：3 入栈 → 2 入栈 → 读到 `*` 记下运算符 → 下一个 2 进来，弹出栈顶的 2 相乘得 4 入栈 → 扫完，栈里是 `[3, 4]`，求和得 `7`。

## 7. 总结

| 要点 | 内容 |
|------|------|
| 核心特性 | 只在栈顶进出，后进先出（LIFO） |
| 基本操作 | push、pop、peek，都是 $O(1)$ |
| 两种实现 | 顺序栈（数组 + top 下标）、链式栈（链表头当栈顶） |
| 典型应用 | 括号匹配、表达式求值、撤销操作、函数调用栈 |

## 练一练

**① [有效的括号](../solutions/0020.md)**（20，简单）｜[力扣原题](https://leetcode.cn/problems/valid-parentheses/)

题意：给一个只包含 `(`、`)`、`[`、`]`、`{`、`}` 的字符串 `s`，判断括号是否合法。左括号必须用同类型右括号按正确顺序闭合。例如 `"()[]{}"` 返回 `True`，`"(]"` 返回 `False`。

示例：输入 `s = "()"` → 输出 `True`

提示：本节第 5 小节的代码就是解法。可以自己用字典 `pairs` 简化 if 判断；记得处理「右括号来了但栈为空」的情况。

**② [最小栈](../solutions/0155.md)**（155，简单）｜[力扣原题](https://leetcode.cn/problems/min-stack/)

题意：设计一个栈，支持 `push`、`pop`、`top` 和 `getMin`（在 $O(1)$ 时间内拿到栈里最小元素）。

示例：依次 `push(-2)`、`push(0)`、`push(-3)`、`getMin()` → `-3`、`pop()`、`top()` → `0`、`getMin()` → `-2`

提示：只用一个栈拿不到最小值。再开一个「辅助栈」，每次入栈时同时把「当前最小值」压入辅助栈；出栈时两个栈一起弹。这样辅助栈的栈顶永远是最小值。
