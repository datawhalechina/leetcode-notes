# 附录 A　LeetCode 刷题指南

## 1. LeetCode 前期准备

如果你是算法和数据结构的新手，建议在刷 LeetCode 之前先学习一下基础知识，这样刷题时会更顺利。

基础知识包括：

- **数据结构**：数组、字符串、链表、树（如二叉树）等。
- **算法**：分治、贪心、回溯、动态规划等。

这个阶段推荐看一些经典的算法基础书来进行学习。这里推荐一下我看过的感觉不错的算法书： 

- 【书籍】[算法（第 4 版）- 谢路云 译](https://book.douban.com/subject/19952400/)
- 【书籍】[大话数据结构 - 程杰 著](https://book.douban.com/subject/6424904/) 
- 【书籍】[趣学算法 - 陈小玉 著](https://book.douban.com/subject/27109832/)
- 【书籍】[算法图解 - 袁国忠 译](https://book.douban.com/subject/26979890/)
- 【书籍】[算法竞赛入门经典（第 2 版） - 刘汝佳 著](https://book.douban.com/subject/25902102/)
- 【书籍】[数据结构与算法分析 - 冯舜玺 译](https://book.douban.com/subject/1139426/)
- 【书籍】[算法导论（原书第 3 版） - 殷建平 / 徐云 / 王刚 / 刘晓光 / 苏明 / 邹恒明 / 王宏志 译](https://book.douban.com/subject/20432061/)

当然，也可以直接看我写的「算法通关手册」，欢迎指正和提出建议，万分感谢。

- 「LeetCode 算法笔记」GitHub 地址：[https://github.com/datawhalechina/leetcode-notes/](https://github.com/datawhalechina/leetcode-notes/)
- 「LeetCode 算法笔记」电子书网站地址：[https://datawhalechina.github.io/leetcode-notes/](https://datawhalechina.github.io/leetcode-notes/)
- 「LeetCode 算法笔记」PDF 下载地址：[https://github.com/datawhalechina/leetcode-notes/releases](https://github.com/datawhalechina/leetcode-notes/releases)

## 2. LeetCode 刷题顺序

讲个笑话，从前有个人以为 LeetCode 的题目是按照难易程度排序的，所以他从 [1. 两数之和](../solutions/0001.md) 开始刷题，结果他卡在了 [4. 寻找两个正序数组的中位数](../solutions/0004.md) 这道困难题上。

LeetCode 的题目序号并不是按难易程度排序的，不建议按序号顺序刷题。新手建议从「简单」难度开始，熟练后再刷中等难度题目，最后考虑面试题或难题。

其实 LeetCode 官方网站上就有整理好的题目不错的刷题清单。链接为：[https://leetcode.cn/leetbook/](https://leetcode.cn/leetbook/)。可以先刷这里边的题目卡片。我这里也做了一个整理。

推荐刷题顺序和目录如下：

- [1. 初级算法](https://leetcode.cn/leetbook/detail/top-interview-questions-easy/)、[2. 数组类算法](https://leetcode.cn/leetbook/detail/all-about-array/)、[3. 数组和字符串](https://leetcode.cn/leetbook/detail/array-and-string/)、[4. 链表类算法](https://leetcode.cn/leetbook/detail/linked-list/)
- [5. 哈希表](https://leetcode.cn/leetbook/detail/hash-table/)、[6. 队列 & 栈](https://leetcode.cn/leetbook/detail/queue-stack/)、[7. 递归](https://leetcode.cn/leetbook/detail/recursion/)、[8. 二分查找](https://leetcode.cn/leetbook/detail/binary-search/)、
- [9. 二叉树](https://leetcode.cn/leetbook/detail/data-structure-binary-tree/)、[10. 中级算法](https://leetcode.cn/leetbook/detail/top-interview-questions-medium/)、[11. 高级算法](https://leetcode.cn/leetbook/detail/top-interview-questions-hard/)、[12. 算法面试题汇总](https://leetcode.cn/leetbook/detail/top-interview-questions/)

当然还可以通过官方推出的「[学习计划 - 力扣](https://leetcode.cn/study-plan/)」按计划每天刷题。

或者直接按分类刷题：

- [附录 B　算法分类索引](b_categories_list.md)：113 道题按算法和题型分好类，点题目直接进题解。

正在准备面试、没有太多时间刷题的小伙伴，可以按照高频题清单按优先级复习。

> **说明**：清单从本书的 113 道题里挑了 60 道最常考的，按面试出现频率和教学价值分成「必会、高频、进阶」三轮，不是实时热度榜。

- [附录 C　面试高频题清单](c_interview_list.md)：三轮复习清单 + 按专题的面试连环问。

## 3. LeetCode 刷题技巧

下面分享一下我在刷题过程中用到的刷题技巧。简单来说，可以分为 $5$ 条：

> 1. 五分钟思考法
> 2. 重复刷题
> 3. 按专题分类刷题
> 4. 写解题报告
> 5. 坚持刷题

### 3.1 五分钟思考法

> **五分钟思考法**：如果一道题如果 $5$ 分钟之内有思路，就立即动手写代码解题。如果 $5$ 分钟之后还没有思路，就直接去看题解。然后根据题解的思路，自己去实现代码。如果发现自己看了题解也无法实现代码，就认真阅读题解的代码，并理解代码的逻辑。

其实，刷算法题的过程和背英语单词很相似。

刚开始学英语时，先从最基础的字母学起，不必纠结每个字母的由来。接着学习简单的单词，也不用深究单词的含义，先记住再说。掌握了基础词汇后，再逐步学习词组、短句、长句，最后阅读文章。

背单词不是看一遍就能记住，而是需要不断重复练习、反复记忆来加深印象。

刷算法题也是如此。零基础时，不要纠结为什么自己想不出解法，或者为什么没想到更高效的方法。遇到没有思路的题目时，直接去看题解区的高赞解答，尽快积累经验，帮助自己快速入门。

### 3.2 重复刷题

> **重复刷题**：遇见不会的题，多刷几遍，不断加深理解。

刷算法题经常是做完一遍后，隔一段时间就忘记了，看到之前做过的题目也未必能立刻想起解题思路。所以，刷题并不是做完一遍就结束了，还需要定期回顾和复习。

此外，一道题往往有多种解法和不同的优化思路。第一次做时可能只想到一种方法，等到第二遍、第三遍时，可能会发现新的解法或更优的实现。

因此，建议对不会的题目多刷几遍，通过反复练习不断加深理解和记忆。

### 3.3 按专题分类刷题

> **按专题分类刷题**：按照不同专题分类刷题，既可以巩固刚学完的算法知识，还可以提高刷题效率。

按专题分类刷题有两个好处：

1. **巩固知识**：刚学完某个算法时，可能对里边的相关知识理解的不够透彻，或者说可能会遗漏一些关键知识点，这时候可以通过刷对应题目的方式来帮助我们巩固刚学完的算法知识。
2. **提高效率**：同类题目所用到的算法知识其实是相同或者相似的，同一种解题思路可以运用到多道题目中。通过不断求解同一类算法专题下的题目，可以大大的提升我们的刷题速度。

### 3.4 写解题报告

> **写解题报告**：如果能够用简洁清晰的语言让别人听懂这道题目的思路，那就说明你真正理解了这道题的解法。

写解题报告是很有用的技巧。如果你能用通俗易懂的语言写出解题思路，说明你真正理解了这道题。这相当于「费曼学习法」，也能减少重复刷题的时间。

### 3.5 坚持刷题

> **坚持刷题**：算法刷题没有捷径，只有不断的刷题、总结，再刷题，再总结。

千万不要相信「3天精通数据结构」这类速成学习宣传。学习算法需要不断积累，反复理解算法思想，并通过刷题来应用知识。

根据我的个人经验，能坚持每天刷题并掌握基础算法知识的人总是少数。但如果你选择了学习算法，希望在达成目标前能坚持下去，通过「刻意练习」把刷题变成兴趣。

## 4. 总结

LeetCode 算法刷题技巧包括：五分钟思考法、重复刷题、按专题分类刷题、写解题报告、坚持刷题。

最重要的是坚持，通过不断练习和总结来掌握算法知识。