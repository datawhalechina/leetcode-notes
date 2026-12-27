# 5.2 二叉树遍历

> **二叉树的遍历**：按照某种顺序，把二叉树中的每个节点都访问一遍，而且每个节点只访问一次。这里的「访问」可以是打印值、计数、查找……题目要什么就做什么。

二叉树由三部分组成：**根节点、左子树、右子树**。只要按不同顺序访问这三部分，就能得到不同的遍历：

- **深度优先（DFS）** ：一条路走到底再回头，有 3 种：
  - **前序**：根 → 左 → 右
  - **中序**：左 → 根 → 右
  - **后序**：左 → 右 → 根
- **广度优先（BFS）** ：一层一层、每层从左到右，就是 **层序遍历**。

下面统一用同一棵 A~G 的树举例：

```
        A
      /   \
     B     C
    / \   / \
   D   E F   G
```

## 1. 四种遍历一眼看全

![图 5-08　四种遍历总览](../images/fig-5-08.svg)

四个小图是同一棵 A~G 树，节点右上角的编号 1~7 就是访问顺序：前序 A B D E C F G、中序 D B E A F C G、后序 D E B F G C A、层序 A B C D E F G；前三种用递归，层序用队列。

先记住「根」在结果里的位置：前序根最前、中序根在中间、后序根在最后。下面逐个展开。

## 2. 前序遍历（根 → 左 → 右）

**前序遍历（Preorder）** ：先访问根节点，再递归遍历左子树，最后递归遍历右子树。

- 如果树空，直接返回；
- 否则依次：**访问根 → 递归左子树 → 递归右子树**。

![图 5-09　前序遍历](../images/fig-5-09.svg)

橙色编号是访问顺序：先根 A（1），再整棵左子树 B、D、E（2~4），最后整棵右子树 C、F、G（5~7）；对应结果 A → B → D → E → C → F → G。

### 2.1 递归写法

```python
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def build_demo():
    #        A
    #      /   \
    #     B     C
    #    / \   / \
    #   D   E F   G
    return TreeNode("A",
                    TreeNode("B", TreeNode("D"), TreeNode("E")),
                    TreeNode("C", TreeNode("F"), TreeNode("G")))

def preorder(root):
    res = []

    def dfs(node):
        if not node:          # 空节点：返回
            return
        res.append(node.val)  # 1. 访问根
        dfs(node.left)        # 2. 递归左子树
        dfs(node.right)       # 3. 递归右子树

    dfs(root)
    return res

print(preorder(build_demo()))   # ['A', 'B', 'D', 'E', 'C', 'F', 'G']
```

代码里那三步的顺序就是「前序」的定义；把访问根的那一行挪到不同位置，就变成中序或后序。

### 2.2 非递归写法：用一个栈

递归是系统帮你维护「调用栈」，自己写也可以显式用一个栈模拟：

1. 根节点先入栈；
2. 栈不空时弹出栈顶并访问它；
3. **先压右孩子，再压左孩子**（这样左孩子后进先出，先被弹出）。

![图 5-10　前序的非递归](../images/fig-5-10.svg)

每张卡片左边是弹出前的栈（栈顶在上），右边是已经输出的序列：弹出 A 后压 C、B；弹出 B 后压 E、D；D、E 是叶子直接输出；剩下的 C、F、G 同理。

```python
def preorder_iter(root):
    if not root:
        return []
    res, stack = [], [root]
    while stack:
        node = stack.pop()        # 弹出就访问
        res.append(node.val)
        if node.right:            # 先压右孩子
            stack.append(node.right)
        if node.left:             # 再压左孩子，左孩子会先被弹出
            stack.append(node.left)
    return res

print(preorder_iter(build_demo()))   # ['A', 'B', 'D', 'E', 'C', 'F', 'G']
```

## 3. 中序遍历（左 → 根 → 右）

**中序遍历（Inorder）** ：先递归左子树，再访问根节点，最后递归右子树。

![图 5-11　中序遍历](../images/fig-5-11.svg)

先整棵左子树 B、D、E 里的中序是 D、B、E（1~3），根 A 排在中间（4），再右子树 F、C、G（5~7）；结果是 D → B → E → A → F → C → G。

```python
def inorder(root):
    res = []

    def dfs(node):
        if not node:
            return
        dfs(node.left)        # 1. 递归左子树
        res.append(node.val)  # 2. 访问根
        dfs(node.right)       # 3. 递归右子树

    dfs(root)
    return res

print(inorder(build_demo()))   # ['D', 'B', 'E', 'A', 'F', 'C', 'G']
```

**中序的特殊用途**：在二叉搜索树里，左子树都比根小、右子树都比根大，所以中序遍历得到的就是 **从小到大的有序序列**。验证 BST 的题目（98）常用这个性质。

## 4. 后序遍历（左 → 右 → 根）

**后序遍历（Postorder）** ：先递归左子树，再递归右子树，最后才访问根节点。

![图 5-12　后序遍历](../images/fig-5-12.svg)

左子树的后序是 D、E、B（1~3），右子树是 F、G、C（4~6），根 A 永远排在最后（7）；结果是 D → E → B → F → G → C → A。

```python
def postorder(root):
    res = []

    def dfs(node):
        if not node:
            return
        dfs(node.left)        # 1. 递归左子树
        dfs(node.right)       # 2. 递归右子树
        res.append(node.val)  # 3. 最后访问根

    dfs(root)
    return res

print(postorder(build_demo()))  # ['D', 'E', 'B', 'F', 'G', 'C', 'A']
```

**后序的特殊用途**：需要「先算孩子，再算自己」的题目——求树高、算路径和、释放整棵树，都要先知道左右子树的结果才能算当前根节点。第 5.3 节的「中序 + 后序」还原树也用到它。

非递归的后序遍历比前序略绕（根最后访问，需要记录前一个访问的节点，或者用两个栈倒序），初学时先写熟递归即可。

## 5. 层序遍历（一层一层：队列 BFS）

**层序遍历（Level Order）** ：从根开始，一层一层从上到下、每层从左到右访问。

![图 5-13　层序遍历与队列](../images/fig-5-13.svg)

层序一趟走下来：先访问第 1 层 A，出队 A 时把 B、C 入队；然后出队 B、C（第 2 层），同时把它们的四个孩子 D、E、F、G 入队；最后依次出队第 3 层。队列先进先出，保证「这一层没轮完，下一层排在后面」。

每出队一个节点就做两件事：访问它；把它的左孩子、右孩子从队尾入队。

```python
from collections import deque

def level_order(root):
    if not root:
        return []
    res, q = [], deque([root])
    while q:
        size = len(q)             # 这一层现在有几个节点
        for _ in range(size):     # 只弹这一层的
            node = q.popleft()
            res.append(node.val)
            if node.left:         # 下一层从左到右入队
                q.append(node.left)
            if node.right:
                q.append(node.right)
    return res

print(level_order(build_demo()))   # ['A', 'B', 'C', 'D', 'E', 'F', 'G']
```

如果题目要「按层分组」（102 题），把 `res.append(node.val)` 改成先建一个 `level = []`、内层循环收集完再 `res.append(level)` 即可。

## 6. 四种遍历怎么选

![图 5-14　四种遍历怎么选](../images/fig-5-14.svg)

前序根在最前、中序根在中间、后序根在最后；层序按层走，用队列。做题时先想「我需要先拿到根、按顺序、先处理孩子，还是一层一层」。

| 遍历 | 顺序 | 主要用途 |
|------|------|----------|
| 前序 | 根 → 左 → 右 | 复制树、序列化、用前序 + 中序构造树（105） |
| 中序 | 左 → 根 → 右 | BST 中序得到递增序列（98 验证 BST） |
| 后序 | 左 → 右 → 根 | 先算孩子再算自己：树高、路径和、删除整棵树（106 还原） |
| 层序 | 一层一层 | 按层处理：层数、右视图、最短路（102 BFS） |

## 7. 总结

| 要点 | 内容 |
|------|------|
| 遍历 | 每个节点访问一次；分深度优先（前/中/后序）和广度优先（层序） |
| 前序 | 根 → 左 → 右；递归三行，非递归用栈「先压右、再压左」 |
| 中序 | 左 → 根 → 右；BST 的中序是从小到大 |
| 后序 | 左 → 右 → 根；先处理子树再处理根 |
| 层序 | 用队列，出队一个就把它的孩子入队；按层循环用 `len(q)` |
| 复杂度 | 每个节点访问一次：时间都是 $O(n)$；递归栈 $O(h)$，层序队列 $O(w)$ |

## 练一练

**① [二叉树的中序遍历](../solutions/0094.md)**（94，简单）｜[力扣原题](https://leetcode.cn/problems/binary-tree-inorder-traversal/)

题意：给二叉树根节点，返回它的中序遍历结果。例如 `root = [1,null,2,3]` 返回 `[1,3,2]`。

示例：输入 `root = [1, null, 2, 3]` → 输出 `[1, 3, 2]`

提示：直接套本节的中序递归模板：左 → 根 → 右。想用非递归，就用栈模拟「一路往左走到底」，弹出时访问，再转向右子树；每个节点进栈出栈各一次，时间 $O(n)$、空间 $O(h)$。

**② [二叉树的层序遍历](../solutions/0102.md)**（102，中等）｜[力扣原题](https://leetcode.cn/problems/binary-tree-level-order-traversal/)

题意：给二叉树根节点，返回按层分组的节点值，例如 `root = [3,9,20,null,null,15,7]` 返回 `[[3],[9,20],[15,7]]`。

示例：输入 `root = [3, 9, 20, null, null, 15, 7]` → 输出 `[[3], [9, 20], [15, 7]]`

提示：就是本节第 5 部分的队列模板。关键是用 `size = len(q)` 记住当前层的节点数，内层循环只处理这一层的节点；处理完每个节点把它的左右孩子入队。每个节点入队出队一次，时间 $O(n)$。
