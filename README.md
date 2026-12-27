# LeetCode 算法笔记（LeetCode-Notes）

<p align="center">
  <img src="docs/images/readme-banner.png" alt="LeetCode 算法笔记：从零开始学算法，9 章 54 篇、500 幅手绘示意图、113 篇高频热门题目题解" width="1200">
</p>

一本写给零基础读者的算法与数据结构教程：先把概念讲明白，再用图把过程画出来，最后用 LeetCode 题目练手。

- **在线阅读**：<https://datawhalechina.github.io/leetcode-notes/>
- **GitHub**：<https://github.com/datawhalechina/leetcode-notes>

## 这套教程有什么

- **9 章 54 篇正文**：从「数据结构与算法是什么」讲到动态规划、图论。每篇围绕一个主题讲透，可以按顺序读，也可以当手册按主题查。
- **500 幅手绘示意图**：正文 391 幅、题解 116 幅，同一套配色和画法；数组怎么挪、指针怎么走、树怎么长、图怎么一圈圈扩开，都一步步画出来。
- **108 道练一练**：每篇正文末尾两道 LeetCode 题（简单 50 道、中等 58 道），给出题意、一条示例和思路提示；标题直接链到站内题解，旁边附「力扣原题」。
- **113 篇高频热门题目题解**：统一为「题目链接 → 题目大意 → 解题思路」，每题都有图解，每个思路都给出 Python 代码和复杂度分析。大部分题给了两种思路：先讲直接的写法，再讲怎么优化。
- **3 个附录**：A 刷题指南；B 把 113 道题按 19 个算法类型归类，每题一句话考点；C 按三轮列出 60 道面试高频题，附专题连环问。

## 章节目录

| 章节 | 讲什么 | 篇数 | 从这读起 |
| --- | --- | --- | --- |
| 第 0 章　起步 | 零基础入门：数据结构与算法是什么、复杂度分析、LeetCode 上手 | 4 | [0.1 写在前面：零基础怎么学算法](docs/ch00/00_01_preface.md) |
| 第 1 章　数组 | 数组基础、二分查找、双指针、滑动窗口、前缀和与差分 | 8 | [1.1 数组基础](docs/ch01/01_01_array_basic.md) |
| 第 2 章　排序 | 冒泡 / 选择 / 插入、希尔、归并、快速、堆、计数 / 桶 / 基数排序 | 7 | [2.1 排序算法概览](docs/ch02/02_01_array_sort_01.md) |
| 第 3 章　链表、栈、队列与哈希表 | 链表基础与排序、链表双指针、栈与单调栈、队列与优先队列、哈希表 | 8 | [3.1 链表基础](docs/ch03/03_01_linked_list_basic.md) |
| 第 4 章　字符串 | 字符串基础、暴力匹配、KMP 算法、字典树 Trie | 4 | [4.1 字符串基础](docs/ch04/04_01_string_basic.md) |
| 第 5 章　树与二叉树 | 树与二叉树基础、遍历、构造与还原、二叉搜索树 | 4 | [5.1 树与二叉树基础](docs/ch05/05_01_tree_basic.md) |
| 第 6 章　算法思想 | 枚举、递归、分治、回溯、贪心、位运算 | 7 | [6.1 枚举（暴力求解）](docs/ch06/06_01_enumeration_algorithm.md) |
| 第 7 章　动态规划 | 入门、一维、二维、背包、子序列、路径与网格 | 6 | [7.1 动态规划入门：从爬楼梯说起](docs/ch07/07_01_dp_intro.md) |
| 第 8 章　图论 | 图的基础与存储、DFS、BFS、拓扑排序、并查集 | 6 | [8.1 图的基础](docs/ch08/08_01_graph_basic.md) |
| 题解集 | 113 道题的题解索引，按章分组 | 113 | [题解索引](docs/solutions/index.md) |
| 附录 | A 刷题指南、B 算法分类索引、C 面试高频题清单 | 3 | [附录 A](docs/appendix/a_leetcode_guide.md)、[附录 B](docs/appendix/b_categories_list.md)、[附录 C](docs/appendix/c_interview_list.md) |

## 怎么读

- **零基础**：从第 0 章按顺序读。每篇读完做练一练，卡住了再看题解；题解只看第一段思路，然后合上自己写。
- **有基础、想补专题**：直接跳章节；或者翻 [附录 B 算法分类索引](docs/appendix/b_categories_list.md)，按算法类型找题做。
- **准备面试**：按 [附录 C 面试高频题清单](docs/appendix/c_interview_list.md) 的三轮顺序复习，再用里面的「面试连环问」串着练。
- **只想过一遍题**：从[题解索引](docs/solutions/index.md) 进入，按专题挑。

## 2.0 与 1.0 的变化

1. **章节重排**：9 章 54 篇的扁平结构（ch00–ch08），顺序改为「起步 → 数组 → 排序 → 线性结构 → 字符串 → 树 → 算法思想 → 动态规划 → 图论」。
2. **正文与配图重做**：正文按零基础口径重写，配图统一成 SVG、统一配色。
3. **练一练升级**：标题链接到站内题解，旁边附「力扣原题」；每题补了示例。
4. **题解集补齐**：113 道题全部有题解和图解，格式统一。
5. **新增附录**：新增算法分类索引与面试高频题清单。
6. **站点迁移**：从 docsify 换成 VitePress，支持本地搜索、深色模式、图片放大、数学公式和代码高亮。
7. **目录收口**：1.0 旧版站点（docsify）已移除，仍可在 git 历史（提交 `3712c0b`）中查看。

## 开源初衷

在互联网行业的技术面试里，算法和数据结构是重点考察的内容。面试官通常会让你分析一个算法题、给出思路，再问时间复杂度和空间复杂度，以此判断你的基础功和解决问题的能力。对求职者来说，把 LeetCode 题做扎实，对拿 offer 很有帮助。

为了帮助零基础的同学和希望系统学习算法与数据结构的人，我们开源了「LeetCode 算法笔记」。教程以基础的数据结构和算法为起点，讲清概念和知识点，再针对不同专题精选 LeetCode 题目做具体讲解，让「理论」和「实战」结合起来。

## 参与贡献

- 发现错别字、代码问题、链接失效或配图看不清，欢迎提 [Issue](https://github.com/datawhalechina/leetcode-notes/issues) 或直接提 PR。
- 每个内容页底部有「在 GitHub 上编辑此页」，改完提交 PR 即可。
- 修改题解时请保持现有结构：`题目链接 → 题目大意 → 解题思路（思路、图解、代码、复杂度分析）`，配图放在 `docs/solutions/images/`。

## 致谢

### 贡献者名单

| 姓名 | 职责 | 联系 |
| --- | --- | --- |
| [杨世超](https://github.com/itcharge) | 项目负责人，2.0 内容与站点 | i@itcharge.cn |

### 其他

特别感谢 [@LSGOMYP](https://github.com/LSGOMYP)、[@Sm1les](https://github.com/Sm1les) 对本项目的帮助与支持。

## 关注我们

<div align=center>
<p>扫描下方二维码关注公众号：Datawhale</p>
<img src="https://raw.githubusercontent.com/datawhalechina/pumpkin-book/master/res/qrcode.jpeg" width="180" height="180">
</div>

## LICENSE

<a rel="license" href="http://creativecommons.org/licenses/by-nc-sa/4.0/"><img alt="知识共享许可协议" style="border-width:0" src="https://img.shields.io/badge/license-CC%20BY--NC--SA%204.0-lightgrey" /></a><br/>本作品采用 <a rel="license" href="http://creativecommons.org/licenses/by-nc-sa/4.0/">知识共享署名 - 非商业性使用 - 相同方式共享 4.0 国际许可协议</a> 进行许可。题目描述与示例版权归 LeetCode 所有。
