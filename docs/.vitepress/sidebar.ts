import type { DefaultTheme } from 'vitepress'

export const sidebar: DefaultTheme.Sidebar = [
  {
    text: '第 0 章　起步：先跑起来',
    collapsed: false,
    items: [
      { text: '0.1 写在前面：零基础怎么学算法', link: '/ch00/00_01_preface' },
      { text: '0.2 数据结构与算法是什么', link: '/ch00/00_02_data_structures_algorithms' },
      { text: '0.3 复杂度分析：怎么衡量算法好坏', link: '/ch00/00_03_algorithm_complexity' },
      { text: '0.4 LeetCode 从零上手', link: '/ch00/00_04_leetcode_start' },
    ],
  },
  {
    text: '第 1 章　数组：算法的第一个操场',
    collapsed: false,
    items: [
      { text: '1.1 数组基础', link: '/ch01/01_01_array_basic' },
      { text: '1.2 二分查找（一）：最基础的写法', link: '/ch01/01_02_array_binary_search_01' },
      { text: '1.3 二分查找（二）：边界与变形', link: '/ch01/01_03_array_binary_search_02' },
      { text: '1.4 双指针（一）：对撞指针', link: '/ch01/01_04_array_two_pointers_01' },
      { text: '1.5 双指针（二）：快慢指针', link: '/ch01/01_05_array_two_pointers_02' },
      { text: '1.6 滑动窗口（一）：固定与可变窗口', link: '/ch01/01_06_array_sliding_window_01' },
      { text: '1.7 滑动窗口（二）：进阶应用', link: '/ch01/01_07_array_sliding_window_02' },
      { text: '1.8 前缀和与差分：让「区间求和」变快', link: '/ch01/01_08_array_prefix_sum' },
    ],
  },
  {
    text: '第 2 章　排序：把数据排整齐',
    collapsed: false,
    items: [
      { text: '2.1 排序算法概览', link: '/ch02/02_01_array_sort_01' },
      { text: '2.2 冒泡排序、选择排序、插入排序', link: '/ch02/02_02_array_sort_02' },
      { text: '2.3 希尔排序', link: '/ch02/02_03_array_sort_03' },
      { text: '2.4 归并排序', link: '/ch02/02_04_array_sort_04' },
      { text: '2.5 快速排序', link: '/ch02/02_05_array_sort_05' },
      { text: '2.6 堆排序', link: '/ch02/02_06_array_sort_06' },
      { text: '2.7 计数排序、桶排序、基数排序', link: '/ch02/02_07_array_sort_07' },
    ],
  },
  {
    text: '第 3 章　链表、栈、队列与哈希表',
    collapsed: false,
    items: [
      { text: '3.1 链表基础', link: '/ch03/03_01_linked_list_basic' },
      { text: '3.2 链表排序', link: '/ch03/03_02_linked_list_sort' },
      { text: '3.3 链表双指针', link: '/ch03/03_03_linked_list_two_pointers' },
      { text: '3.4 栈', link: '/ch03/03_04_stack_basic' },
      { text: '3.5 单调栈', link: '/ch03/03_05_monotone_stack' },
      { text: '3.6 队列', link: '/ch03/03_06_queue_basic' },
      { text: '3.7 优先队列（堆）', link: '/ch03/03_07_priority_queue' },
      { text: '3.8 哈希表', link: '/ch03/03_08_hash_table' },
    ],
  },
  {
    text: '第 4 章　字符串',
    collapsed: false,
    items: [
      { text: '4.1 字符串基础', link: '/ch04/04_01_string_basic' },
      { text: '4.2 字符串暴力匹配', link: '/ch04/04_02_string_brute_force' },
      { text: '4.3 KMP 算法', link: '/ch04/04_03_string_kmp' },
      { text: '4.4 字典树 Trie', link: '/ch04/04_04_trie' },
    ],
  },
  {
    text: '第 5 章　树与二叉树',
    collapsed: false,
    items: [
      { text: '5.1 树与二叉树基础', link: '/ch05/05_01_tree_basic' },
      { text: '5.2 二叉树遍历', link: '/ch05/05_02_binary_tree_traverse' },
      { text: '5.3 二叉树的构造与还原', link: '/ch05/05_03_binary_tree_reduction' },
      { text: '5.4 二叉搜索树', link: '/ch05/05_04_binary_search_tree' },
    ],
  },
  {
    text: '第 6 章　算法思想：从暴力到优化',
    collapsed: false,
    items: [
      { text: '6.1 枚举（暴力求解）', link: '/ch06/06_01_enumeration_algorithm' },
      { text: '6.2 递归', link: '/ch06/06_02_recursive_algorithm' },
      { text: '6.3 分治', link: '/ch06/06_03_divide_and_conquer_algorithm' },
      { text: '6.4 回溯', link: '/ch06/06_04_backtracking_algorithm' },
      { text: '6.5 贪心', link: '/ch06/06_05_greedy_algorithm' },
      { text: '6.6 位运算（一）：基础操作', link: '/ch06/06_06_bit_operation_01' },
      { text: '6.7 位运算（二）：进阶技巧', link: '/ch06/06_07_bit_operation_02' },
    ],
  },
  {
    text: '第 7 章　动态规划：最重要也最难的一章',
    collapsed: false,
    items: [
      { text: '7.1 动态规划入门：从爬楼梯说起', link: '/ch07/07_01_dp_intro' },
      { text: '7.2 一维动态规划', link: '/ch07/07_02_dp_1d' },
      { text: '7.3 二维动态规划', link: '/ch07/07_03_dp_2d' },
      { text: '7.4 背包问题', link: '/ch07/07_04_knapsack' },
      { text: '7.5 子序列动态规划', link: '/ch07/07_05_dp_subsequence' },
      { text: '7.6 路径与网格动态规划', link: '/ch07/07_06_dp_path' },
    ],
  },
  {
    text: '第 8 章　图论',
    collapsed: false,
    items: [
      { text: '8.1 图的基础', link: '/ch08/08_01_graph_basic' },
      { text: '8.2 图的存储', link: '/ch08/08_02_graph_structure' },
      { text: '8.3 深度优先搜索（DFS）', link: '/ch08/08_03_graph_dfs' },
      { text: '8.4 广度优先搜索（BFS）', link: '/ch08/08_04_graph_bfs' },
      { text: '8.5 拓扑排序', link: '/ch08/08_05_graph_topological_sorting' },
      { text: '8.6 并查集', link: '/ch08/08_06_union_find' },
    ],
  },
  {
    text: '附录　工具与速查',
    collapsed: false,
    items: [
      { text: '附录 A　LeetCode 刷题指南', link: '/appendix/a_leetcode_guide' },
      { text: '附录 B　算法分类索引', link: '/appendix/b_categories_list' },
      { text: '附录 C　面试高频题清单', link: '/appendix/c_interview_list' },
    ],
  },
]
