# 5.4 二叉搜索树

> 前面学的二叉树只规定「每个节点最多两个孩子」，没有规定值怎么放。**二叉搜索树（Binary Search Tree, BST）** 加了一条大小规则：左小右大。有了这条规则，查找、插入、删除都只需要沿着一条路径走，平均 $O(\log n)$。

## 1. 左小右大：BST 的定义

**二叉搜索树** 满足：

- 每个节点 **左子树** 里所有节点的值都 **小于** 它；
- 每个节点 **右子树** 里所有节点的值都 **大于** 它；
- 左子树和右子树本身也都是二叉搜索树。

![图 5-22　二叉搜索树定义](../images/fig-5-22.svg)

左边这棵 BST 以 8 为根：蓝色左子树里的 3、1、6、4、7 全都小于 8，紫色右子树里的 10、14、13 全都大于 8；它的中序遍历是 1、3、4、6、7、8、10、13、14，正好从小到大。

因为「左小右大」，所以 **中序遍历 BST 的结果一定严格递增**；反过来也可以用这个性质验证一棵树是不是合法 BST。

> **易错点**：不是「比父节点小/大」就行，而是整棵左子树都比根小、整棵右子树都比根大。比如根 5 的右孩子是 4，虽然 $4 < 5$？不对——$4 < 5$ 就说明它在右子树里违规了（右子树必须都 $> 5$）。做题要整棵子树比较，而不是只和父节点比。

## 2. 在 BST 中查找

**查找 val**：从根开始和当前节点比较——

- `val == root.val`：找到了，返回当前节点；
- `val < root.val`：要的数更小，只可能在左边，去左子树继续找；
- `val > root.val`：去右子树继续找；
- 走到空节点（None）：说明树里没有 val，返回 None。

![图 5-23　BST 中查找](../images/fig-5-23.svg)

在这棵树里找 6：从根 8 开始（$6 < 8$ 往左）到 3（$6 > 3$ 往右）到 6（$6 == 6$）返回；只比了 3 次，完全不用看 10、14 那边。

```python
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def build_bst_demo():
    #        8
    #      /   \
    #     3     10
    #    / \      \
    #   1   6      14
    #      / \    /
    #     4   7  13
    n13 = TreeNode(13)
    n1, n4, n7 = TreeNode(1), TreeNode(4), TreeNode(7)
    n6 = TreeNode(6, n4, n7)
    n3 = TreeNode(3, n1, n6)
    n14 = TreeNode(14, n13)
    n10 = TreeNode(10, None, n14)
    return TreeNode(8, n3, n10)

def search(root, val):
    while root:                      # 循环写法：一路往下走
        if val == root.val:
            return root
        root = root.left if val < root.val else root.right
    return None

root = build_bst_demo()
print(search(root, 6).val)   # 6
print(search(root, 5))       # None
```

递归写法完全一样，只是把「root 往左/往右移动」换成递归调用 `search(root.left, val)` 或 `search(root.right, val)`，空节点返回 None。

**复杂度**：每次比较都能排除一整棵子树。树比较平衡时每层砍掉约一半节点，最多走树高 $h = O(\log n)$ 步；最坏情况下树退化成一条链，要 $O(n)$。循环只用了几个指针（$O(1)$ 额外空间），递归需要调用栈 $O(h)$。

## 3. 在 BST 中插入

**插入 val**：和查找几乎一样，一路比较往下走；遇到空位（None）就新建节点挂上去。插入的新节点一定成为叶子，不会挪动旧节点。

![图 5-24　BST 插入](../images/fig-5-24.svg)

往树里插 5：$5 < 8$ 往左到 3，$5 > 3$ 往右到 6，$5 < 6$ 往左到 4，$5 > 4$ 往右——右边是空位，于是新建节点 5 挂成 4 的右孩子。

```python
def insert(root, val):
    if not root:                     # 空位：新建节点
        return TreeNode(val)
    if val < root.val:
        root.left = insert(root.left, val)
    elif val > root.val:
        root.right = insert(root.right, val)
    # val == root.val：一般 BST 不放重复值，直接不插
    return root

root = build_bst_demo()
root = insert(root, 5)
print(root.left.right.left.right.val)   # 5：挂在 4 的右边
```

> **注意**：普通 BST 不允许重复值；如果题目要求可以有重复，通常会约定「相等的放左边/右边」或给节点加计数字段，按题意来。

## 4. 创建一棵 BST

**创建 BST**：从空树开始，把数组里的数一个一个 `insert` 进去。第一个数成为根，后面的数都按「小往左、大往右」走到空位挂上。

![图 5-25　BST 创建过程](../images/fig-5-25.svg)

按 `[8, 3, 10, 1, 6, 14, 4, 7, 13]` 顺序插入：8 当根；3 挂左、10 挂右；1 挂 3 左边、6 挂 3 右边；14 挂 10 右边，4、7 挂 6 两边，13 挂 14 左边。

```python
def build_bst(values):
    root = None
    for v in values:
        root = insert(root, v)
    return root

root = build_bst([8, 3, 10, 1, 6, 14, 4, 7, 13])

def inorder(t):
    return [] if not t else inorder(t.left) + [t.val] + inorder(t.right)

print(inorder(root))   # [1, 3, 4, 6, 7, 8, 10, 13, 14]
```

**同一个数组、不同插入顺序，得到的树可能长得完全不同**：要是按 `[1, 2, 3, 4, 5, 6]` 升序插入，每个新值都往右挂，最后得到一条向右的链，效率就从 $O(\log n)$ 退化成 $O(n)$。这就是 6.5 节要讨论的「平衡」问题的由来。

## 5. 在 BST 中删除

**删除 val** 是最复杂的一步，因为删完还要保持左小右大。先找到要删的节点，再按它有几个孩子分三种情况：

![图 5-26　BST 删除三种情况](../images/fig-5-26.svg)

① 没有孩子（叶子）：直接删，父节点的对应指针改成 None；② 只有一个孩子：让这个孩子直接顶替它的位置；③ 两个孩子：找中序后继顶替它的值，再删掉后继原来的位置。

### 5.1 情况 ③ 的细节：中序后继

要删的节点有两个孩子时，不能随便拿一个孩子顶替。做法是：

1. 找它的 **中序后继**：右子树里一路往左走到底的那个节点，也就是「比它大的数里最小的一个」；
2. 把后继的值抄到当前节点上（值覆盖）；
3. 再去右子树里删掉原来的后继节点。

![图 5-27　后继顶替删除](../images/fig-5-27.svg)

删 3（左孩子 1、右孩子 6 带着 4 和 7）：右子树一路往左 6 → 4，后继是 4；把 4 抄到 3 的位置（此时 4 出现了两次），再去右子树删掉原来那个 4（它没有左孩子，直接让 6.left = None）。

后继节点一定 **没有左孩子**（否则左边还有更小的），所以第 3 步删除后继最多只是「删叶子」或「只有一个孩子」，又回到前两种情况，特别好处理。也可以用对称的 **前驱**（左子树里最右的节点）来顶替，结果同样合法。

```python
def delete(root, val):
    if not root:
        return None
    if val < root.val:
        root.left = delete(root.left, val)
        return root
    if val > root.val:
        root.right = delete(root.right, val)
        return root

    # 找到了要删的节点：按孩子个数分三种情况
    if not root.left:                 # ① 没有左孩子（含叶子）：右孩子顶上
        return root.right
    if not root.right:                # ② 没有右孩子：左孩子顶上
        return root.left

    # ③ 左右都有：找右子树最小节点（中序后继）
    succ = root.right
    while succ.left:
        succ = succ.left
    root.val = succ.val               # 用后继的值覆盖
    root.right = delete(root.right, succ.val)   # 去右子树删原来的后继
    return root

# ① 删叶子 1
t1 = delete(build_bst([8, 3, 10, 1, 6, 14, 4, 7, 13]), 1)
print(inorder(t1))   # [3, 4, 6, 7, 8, 10, 13, 14]

# ② 删只有一个孩子的 10
t2 = delete(build_bst([8, 3, 10, 1, 6, 14, 4, 7, 13]), 10)
print(inorder(t2))   # [1, 3, 4, 6, 7, 8, 13, 14]

# ③ 删有两个孩子的 3
t3 = delete(build_bst([8, 3, 10, 1, 6, 14, 4, 7, 13]), 3)
print(inorder(t3))   # [1, 4, 6, 7, 8, 10, 13, 14]
```

三种情况中，第 ③ 种最容易写错：覆盖完值后，一定要去 **右子树** 里删后继，而不是在原地改指针。另外，如果当前节点只有一边孩子，直接 `return root.right` 或 `return root.left` 就完成了「孩子顶替」，不用再手动清理指针。

## 6. 效率与退化

![图 5-28　BST 效率与退化](../images/fig-5-28.svg)

平衡时树高约 $\log_2(n+1)$，查找、插入、删除都只走一条路径 → $O(\log n)$；按 1、2、3、4、5、6 升序插入会退化成一条右斜链，高 6，每次都要走到最底 → $O(n)$。

| 操作 | 平衡（平均） | 最坏（退化） | 额外空间（循环写法） |
|------|--------------|--------------|----------------------|
| 查找 | $O(\log n)$ | $O(n)$ | $O(1)$ |
| 插入 | $O(\log n)$ | $O(n)$ | $O(1)$ |
| 删除 | $O(\log n)$ | $O(n)$ | $O(1)$ |

- **优点**：平均 $O(\log n)$，中序能按顺序遍历，找最小值/最大值也只走一条路；
- **缺点**：树形依赖插入顺序，最坏退化成 $O(n)$；为了避免这种情况，出现了 **平衡二叉搜索树**（AVL 树、红黑树），靠旋转把高度控制在 $O(\log n)$；
- **和哈希表比**：哈希表平均 $O(1)$ 查找更快，但不保留顺序、不能做范围查询；BST 保留了有序性，这是它的价值。

## 7. 总结

| 要点 | 内容 |
|------|------|
| 定义 | 左子树所有值 < 根，右子树所有值 > 根，左右子树也递归满足 |
| 中序遍历 | 一定得到从小到大有序序列 |
| 查找 | 比当前小往左、大往右、相等返回；空节点 = 没找到 |
| 插入 | 和查找一样走到空位，挂上新节点（新节点一定是叶子） |
| 删除 | 无孩子直接删；一个孩子让孩子顶替；两个孩子用中序后继覆盖后再删后继 |
| 复杂度 | 平衡 $O(\log n)$，退化 $O(n)$；靠 AVL / 红黑树保持平衡 |

## 练一练

**① [验证二叉搜索树](../solutions/0098.md)**（98，中等）｜[力扣原题](https://leetcode.cn/problems/validate-binary-search-tree/)

题意：给二叉树根节点，判断它是不是合法的 BST。例如 `[2,1,3]` 是，`[5,1,4,null,null,3,6]` 不是（4 在 5 的右子树里却小于 5）。

示例：输入 `root = [2, 1, 3]` → 输出 `True`

提示：两种写法。① 中序遍历把值收进列表，检查是否 **严格递增**（注意用 `>=` 判断重复违规）；② 递归带上下界 `check(node, low, high)`，当前值必须在 `(low, high)` 内，左子树上界改成当前值、右子树下界改成当前值。每个节点访问一次，时间 $O(n)$。

**② [二叉搜索树中的搜索](../solutions/0700.md)**（700，简单）｜[力扣原题](https://leetcode.cn/problems/search-in-a-binary-search-tree/)

题意：给 BST 根节点和目标值 val，找到值等于 val 的节点并返回它的子树；找不到返回 None。例如 `root = [4,2,7,1,3]`、`val = 2` 返回以 2 为根的子树。

示例：输入 `root = [4, 2, 7, 1, 3], val = 2` → 输出 `[2, 1, 3]`

提示：就是本节第 2 部分的查找：`val == root.val` 返回当前节点；`val < root.val` 递归左子树；否则递归右子树；空节点返回 None。不用遍历整棵树，平均 $O(\log n)$，最坏 $O(n)$。
