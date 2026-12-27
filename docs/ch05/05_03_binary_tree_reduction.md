# 5.3 二叉树的构造与还原

> **二叉树的还原**：已知二叉树的遍历序列，反推出原来的树结构。面试常考「给前序 + 中序，构造二叉树」（105），本质就是递归地找根、切区间。本节题目默认所有节点值互不相同。

## 1. 只给一种遍历序列为什么不够

每种遍历序列本身都是唯一的：给一棵树，能写出唯一的前序、中序、后序。但反过来，只给一种序列，往往对应很多棵不同的树。

![图 5-15　单一遍历不够](../images/fig-5-15.svg)

只有 A、B 两个节点：前序都是 A B 的两棵树分别是「B 在左」和「B 在右」；后序 B A 同理；中序 B A 甚至能对应「根是 A，B 在左」和「根是 B，A 在右」两棵不同的树。

原因：遍历只告诉你「访问顺序」，没告诉你「哪边是空」。只要树里有只有一个孩子的节点，就分不清孩子挂在左还是右。

## 2. 哪些组合能唯一还原

![图 5-16　哪些组合能还原](../images/fig-5-16.svg)

前序 + 中序、中序 + 后序、中序 + 层序都能唯一还原（中序负责分出左右子树界线）；前序 + 后序一般不行，缺了中序就分不清左右。

- **前序 + 中序**：前序第 1 个是根，中序里根左边是左子树、右边是右子树；
- **中序 + 后序**：后序最后 1 个是根，同样用中序分左右；
- **中序 + 层序**：层序第 1 个是根，再用中序分左右；
- **前序 + 后序**：一般不行，除非是满二叉树（每个节点 0 个或 2 个孩子）。

所以口诀是：**想还原，组合里必须有中序**。

## 3. 前序 + 中序：前序定根，中序分左右

以前序 `[3, 9, 20, 15, 7]`、中序 `[9, 3, 15, 20, 7]` 为例：

1. 前序第一个 `3` 是整棵树的根；
2. 在中序里找到 `3` 的位置：它左边 `[9]` 是左子树（1 个节点），右边 `[15, 20, 7]` 是右子树（3 个节点）；
3. 前序去掉根后是 `[9, 20, 15, 7]`，按左 1 个、右 3 个切开：左 `[9]`、右 `[20, 15, 7]`；
4. 左子树只剩 `[9]` → 根 9、左右为空；右子树 `[20, 15, 7]` + 中序 `[15, 20, 7]` → 根 20，中序左边 `[15]`、右边 `[7]`，分别是它的左、右孩子。

![图 5-17　前序与中序还原](../images/fig-5-17.svg)

前序第一格 3 是根；中序里 3 左边的 9 归左子树、右边的 15、20、7 归右子树；按同样的节点个数去切前序，递归得到右边的树。

![图 5-18　前序与中序拆解](../images/fig-5-18.svg)

四张卡片把递归拆开：① 整棵树取根 3、切成左 1 右 3；② 左子树只剩 9，是叶子；③ 右子树取根 20，再分出 15、7；④ 四条边连好，树还原完成。

```python
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

class Solution:
    def buildTree(self, preorder, inorder):
        pos = {val: i for i, val in enumerate(inorder)}   # 中序：值 -> 下标

        def build(preL, preR, inL, inR):                  # 区间都是左闭右开
            if preL >= preR:
                return None
            root_val = preorder[preL]                     # 前序第一个是根
            k = pos[root_val]                             # 中序里的位置
            left_size = k - inL                           # 左子树节点数
            root = TreeNode(root_val)
            root.left = build(preL + 1, preL + 1 + left_size, inL, k)
            root.right = build(preL + 1 + left_size, preR, k + 1, inR)
            return root

        return build(0, len(preorder), 0, len(inorder))

def preorder(t):
    return [] if not t else [t.val] + preorder(t.left) + preorder(t.right)

def inorder(t):
    return [] if not t else inorder(t.left) + [t.val] + inorder(t.right)

t = Solution().buildTree([3, 9, 20, 15, 7], [9, 3, 15, 20, 7])
print(preorder(t))   # [3, 9, 20, 15, 7]
print(inorder(t))    # [9, 3, 15, 20, 7]
```

注意三个细节：

- **为什么用字典 `pos`**：每层递归都在中序里找根的位置，用字典是 $O(1)$，整体 $O(n)$；每次都线性找会变成 $O(n^2)$；
- **区间用左闭右开**：`[L, R)` 空区间就是 `L >= R`，不用额外处理边界；
- **切前序要按数量**：左右子树在中序里各有多少个节点，前序就按这个数量切。

## 4. 中序 + 后序：后序定根（最后一个）

同样的树，中序 `[9, 3, 15, 20, 7]`、后序 `[9, 15, 7, 20, 3]`：后序最后一个是根 `3`，中序按 `3` 分成左 `[9]`、右 `[15, 20, 7]`；后序去掉最后一个根，按左 1 个、右 3 个切开成 `[9]` 和 `[15, 7, 20]`。

![图 5-19　中序与后序还原](../images/fig-5-19.svg)

中序不变；后序最后格 3 是根，前 1 个 9 归左子树，中间 15、7、20 归右子树；右子树同理：后序最后 20 是根，中序分出左 15、右 7。

```python
class Solution:
    def buildTree(self, inorder, postorder):   # 106 的入参顺序是 (inorder, postorder)
        pos = {val: i for i, val in enumerate(inorder)}

        def build(inL, inR, postL, postR):
            if inL >= inR:
                return None
            root_val = postorder[postR - 1]              # 后序最后一个是根
            k = pos[root_val]
            left_size = k - inL
            root = TreeNode(root_val)
            root.left = build(inL, k, postL, postL + left_size)
            root.right = build(k + 1, inR, postL + left_size, postR - 1)
            return root

        return build(0, len(inorder), 0, len(postorder))

t = Solution().buildTree([9, 3, 15, 20, 7], [9, 15, 7, 20, 3])
print(preorder(t))   # [3, 9, 20, 15, 7]
```

和前序 + 中序相比，只改了 **根从哪里取**：前序区间取左端 `preorder[preL]`，后序区间取右端 `postorder[postR - 1]`。中序切法、长度计算完全一样。

## 5. 前序 + 后序：一般还原不出唯一的一棵

![图 5-20　前序与后序不行](../images/fig-5-20.svg)

前序 [1, 2]、后序 [2, 1] 同时满足「2 是 1 的左孩子」和「2 是 1 的右孩子」两棵树，因为 1 只有一个孩子，两种遍历都看不出左右。

只有当树是 **满二叉树**（每个节点 0 个或 2 个孩子）时，前序 + 后序才能唯一还原；只要出现单孩子节点就不唯一。LeetCode 889 题就要求前序 + 后序构造，它默认给出的序列来自满二叉树，做法是用前序第二个元素在后序里找位置来确定左子树长度。

## 6. 通用流程与易错点

![图 5-21　构造通用流程](../images/fig-5-21.svg)

四步走：① 取根（前序左端 / 后序右端 / 层序队首）；② 中序里用字典定位 k，`leftSize = k − inL`；③ 按 `leftSize` 切前序 / 后序的左右区间；④ 递归建左右子树、返回根。

| 易错点 | 正确做法 |
|--------|----------|
| 每层线性找根 | 预先建 `pos = {值: 中序下标}`，找根 $O(1)$ |
| `leftSize` 算错 | `leftSize = k - inL`，其中 `inL` 是当前中序区间左端，不是 0 |
| 左子树为空还递归 | `leftSize == 0` 时左区间是空的，直接 `None` 返回 |
| 区间越界 | 统一用左闭右开 `[L, R)`；递归前判 `preL >= preR` 或 `inL >= inR` |

## 7. 总结

| 组合 | 能否唯一还原 | 谁定根 | 示例题 |
|------|--------------|--------|--------|
| 前序 + 中序 | ✓ 可以 | 前序第 1 个 | 105 |
| 中序 + 后序 | ✓ 可以 | 后序最后 1 个 | 106 |
| 中序 + 层序 | ✓ 可以 | 层序第 1 个 | — |
| 前序 + 后序 | ✗ 一般不行 | 两边都能定根，但分不出左右 | 889（限满二叉树） |

核心思路一句话：**中序用来分左右，另一个遍历用来定根**；递归处理同一套区间，代码只是切法不同。

## 练一练

**① [从前序与中序遍历序列构造二叉树](../solutions/0105.md)**（105，中等）｜[力扣原题](https://leetcode.cn/problems/construct-binary-tree-from-preorder-and-inorder-traversal/)

题意：给前序和中序序列（值互不相同），返回构造出的二叉树根节点。例如前序 `[3,9,20,15,7]`、中序 `[9,3,15,20,7]`。

示例：输入 `preorder = [3, 9, 20, 15, 7], inorder = [9, 3, 15, 20, 7]` → 输出 `[3, 9, 20, null, null, 15, 7]`

提示：就是本节第 3 部分的完整代码：字典存中序下标，`build(preL, preR, inL, inR)` 左闭右开，`left_size = k - inL` 切区间。每个节点只建一次，时间 $O(n)$，字典和递归栈空间 $O(n)$。

**② [相同的树](../solutions/0100.md)**（100，简单）｜[力扣原题](https://leetcode.cn/problems/same-tree/)

题意：给两棵二叉树的根 p、q，判断它们结构相同且对应节点值相等。例如 `[1,2,3]` 和 `[1,2,3]` 返回 True，`[1,2]` 和 `[1,null,2]` 返回 False。

示例：输入 `p = [1, 2, 3], q = [1, 2, 3]` → 输出 `True`

提示：同时递归两棵树：都为空 → True；一个空一个不空 → False；值不等 → False；否则继续比 `isSameTree(p.left, q.left) and isSameTree(p.right, q.right)`。这和还原树一样，都是把树拆成「根 + 左子树 + 右子树」三件事同时处理。
