---
layout: home

hero:
  name: LeetCode 算法笔记
  text: 从零开始学算法
  tagline: 写给零基础读者的算法与数据结构教程。先讲「它是干什么用的」，再讲怎么写；9 章 54 篇、500 幅手绘示意图、108 道 LeetCode 练习、113 篇高频热门题目题解。
  image:
    src: /home/hero.svg
    alt: LeetCode 算法笔记：二分查找、二叉树与图论示意图
    width: 960
    height: 640
  actions:
    - theme: brand
      text: 开始阅读
      link: /ch00/00_01_preface
    - theme: alt
      text: GitHub
      link: https://github.com/datawhalechina/leetcode-notes

features:
  - title: 第 0 章　起步：先跑起来
    details: 不懂算法也能看懂：认识复杂度，刷完第一道 LeetCode
    link: /ch00/00_01_preface
  - title: 第 1 章　数组：算法的第一个操场
    details: 二分查找、双指针、滑动窗口、前缀和一次讲透
    link: /ch01/01_01_array_basic
  - title: 第 2 章　排序：把数据排整齐
    details: 从冒泡、快排、堆排序到计数、桶、基数排序
    link: /ch02/02_01_array_sort_01
  - title: 第 3 章　链表、栈、队列与哈希表
    details: 线性数据结构全家桶，含单调栈与优先队列
    link: /ch03/03_01_linked_list_basic
  - title: 第 4 章　字符串
    details: 暴力匹配、KMP 与字典树 Trie
    link: /ch04/04_01_string_basic
  - title: 第 5 章　树与二叉树
    details: 遍历、构造与还原、二叉搜索树
    link: /ch05/05_01_tree_basic
  - title: 第 6 章　算法思想：从暴力到优化
    details: 枚举、递归、分治、回溯、贪心、位运算
    link: /ch06/06_01_enumeration_algorithm
  - title: 第 7 章　动态规划
    details: 从爬楼梯、背包到子序列与路径 DP
    link: /ch07/07_01_dp_intro
  - title: 第 8 章　图论
    details: 图的存储、DFS、BFS、拓扑排序与并查集
    link: /ch08/08_01_graph_basic
  - title: 附录 A　LeetCode 刷题指南
    details: 书单、刷题顺序与面试准备建议
    link: /appendix/a_leetcode_guide
  - title: 附录 B　算法分类索引
    details: 19 个分类覆盖 113 题，按算法类型查题
    link: /appendix/b_categories_list
  - title: 附录 C　面试高频题清单
    details: 60 道高频题分三轮，附面试连环问
    link: /appendix/c_interview_list
  - title: 113 篇高频热门题目题解
    details: 题目大意、思路、图解、代码与复杂度
    link: /solutions/
  - title: 看图学算法
    details: 500 幅手绘示意图，把抽象过程一步步画出来
    link: '#showcase'
  - title: 学习路线
    details: 从第 0 章到图论，五步走完算法入门
    link: '#route'
---

<div class="home-stats">
  <div class="home-stat"><strong>9</strong><span>章正文</span></div>
  <div class="home-stat"><strong>54</strong><span>篇专题</span></div>
  <div class="home-stat"><strong>500</strong><span>幅手绘示意图</span></div>
  <div class="home-stat"><strong>108</strong><span>道 LeetCode 练习</span></div>
  <div class="home-stat"><strong>113</strong><span>篇高频热门题目题解</span></div>
</div>

<div class="home-about">
<h2 class="home-about-title">这本教程讲什么</h2>
<div class="home-about-body">
<p>一份写给零基础读者的算法入门教程。不假设你学过数据结构，也不要求先会 C++：每个知识点先讲清楚「它是干什么用的、为什么需要它」，再讲「怎么写、怎么练」。</p>
<p>全书 9 章 54 篇，按「<strong>数组与排序 → 线性结构 → 字符串与树 → 算法思想 → 动态规划与图论</strong>」铺开。难点都用图示拆开：数组怎么挪、指针怎么走、树怎么长、图怎么一圈圈扩开，每一步都画出来。每篇末尾配两道 LeetCode「练一练」，学完就能上手做。</p>
<p>113 道题都写了题解：题目大意、思路、图解、代码和复杂度分析；附录 B 按算法类型给题分类，附录 C 按面试优先级挑出 60 道，想查题、想复习面试都有入口。</p>
</div>
<div class="home-about-facts">
<h3>这套教程的特点</h3>
<ul class="home-points">
<li>零基础友好，不要求先学 C++ 或背模板</li>
<li>每篇平均 7 幅以上示意图，先看图再读字</li>
<li>54 篇正文 × 2 道练一练，简单 50 道、中等 58 道</li>
<li>先讲用途再讲代码，短句、说人话</li>
</ul>
</div>
</div>

<div class="home-showcase" id="showcase">
<h2 class="home-title">先看图，再读字</h2>
<p class="home-showcase-lead">算法难在「过程看不见」。我们把每一步的变化都画出来 —— 下面三张图，分别来自第 1、5、8 章。</p>
<div class="home-gallery">
<figure class="home-figure">
<div class="home-figure-img"><img src="./images/fig-1-08.svg" alt="二分查找示意图：在有序数组里找 6" loading="lazy"></div>
<figcaption><span class="home-figure-tag">第 1 章 · 二分查找</span><strong>在有序数组里找 6</strong><span>三个指针圈定范围，每次砍掉一半</span></figcaption>
</figure>
<figure class="home-figure">
<div class="home-figure-img"><img src="./images/fig-5-08.svg" alt="二叉树四种遍历总览示意图" loading="lazy"></div>
<figcaption><span class="home-figure-tag">第 5 章 · 二叉树</span><strong>四种遍历，一张图看懂</strong><span>前序、中序、后序、层序的区别</span></figcaption>
</figure>
<figure class="home-figure">
<div class="home-figure-img"><img src="./images/fig-8-53.svg" alt="并查集 union 合并两个阵营示意图" loading="lazy"></div>
<figcaption><span class="home-figure-tag">第 8 章 · 并查集</span><strong>合并两个阵营</strong><span>只改了一个父节点，两棵树就连在一起</span></figcaption>
</figure>
</div>
</div>

<div class="home-cards">
<div class="home-card">
<h3>适合谁读</h3>
<ul>
<li><strong>完全零基础的同学</strong>：没学过数据结构，想有人从「数组是什么」开始带着学。</li>
<li><strong>学过语法但不会做题的同学</strong>：知道循环和判断，一拿到题却不知道从哪下手。</li>
<li><strong>准备实习 / 校招面试的同学</strong>：想按专题系统复习一遍，把常考的数据结构和套路理清楚。</li>
</ul>
</div>
<div class="home-card">
<h3>读完你能做到</h3>
<ul>
<li>看到一道题，能判断它属于哪类模型，并说出大致思路与复杂度。</li>
<li>手写二分、双指针、滑动窗口、递归与回溯、动态规划等高频模板。</li>
<li>独立完成 LeetCode 简单题和大部分中等题，覆盖数组、链表、树、图、DP 等核心专题。</li>
<li>建立一张完整的算法知识地图，知道每个知识点为什么存在、彼此怎么联系。</li>
</ul>
</div>
</div>

<div class="home-route" id="route">
<h2 class="home-title">学习路线</h2>
<ol class="home-steps">
<li><span class="home-step-num">01</span><h3>打地基</h3><p class="home-step-chapter">第 0–1 章</p><p class="home-step-desc">复杂度、数组、二分查找、双指针、滑动窗口、前缀和</p></li>
<li><span class="home-step-num">02</span><h3>排序与线性结构</h3><p class="home-step-chapter">第 2–3 章</p><p class="home-step-desc">七大排序，以及链表、栈、队列、哈希表</p></li>
<li><span class="home-step-num">03</span><h3>字符串与树</h3><p class="home-step-chapter">第 4–5 章</p><p class="home-step-desc">字符串匹配、Trie、二叉树遍历与二叉搜索树</p></li>
<li><span class="home-step-num">04</span><h3>算法思想</h3><p class="home-step-chapter">第 6 章</p><p class="home-step-desc">枚举、递归、分治、回溯、贪心、位运算</p></li>
<li><span class="home-step-num">05</span><h3>动态规划与图论</h3><p class="home-step-chapter">第 7–8 章</p><p class="home-step-desc">背包、子序列、路径 DP，图的遍历、拓扑排序、并查集</p></li>
</ol>
</div>

<div class="home-cta">
<div class="home-cta-text">
<h2>准备好了吗？从第一个知识点开始</h2>
<p>不需要任何算法基础。第 0 章带你弄懂复杂度、刷完第一道 LeetCode，然后一路学下去。</p>
</div>
<a class="home-cta-button" href="./ch00/00_01_preface.html">从第 0 章开始 →</a>
</div>
