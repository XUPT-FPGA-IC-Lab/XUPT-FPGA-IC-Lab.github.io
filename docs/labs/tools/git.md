---
prev: false
---

# Git 基础使用

git是一种非常有用的代码版本管理工具，学会本工具的使用，有助于在比赛期间高效管理参赛队伍的代码项目与FPGA工程，也利于接入更加专业的团队开发流程。

## 推荐教程

MIT《计算机教育中缺失的一课》：[版本控制（Git），2020 中文版](https://missing-semester-cn.github.io/2020/version-control/)（[英文原版](https://missing.csail.mit.edu/2020/version-control/)）。先读「暂存区」和「Git 的命令行接口」里的「基础」「分支和合并」「远端操作」，再做文末习题。刚接触 Git 不用从对象存储和哈希细节开始。

## 完成哪些练习

以中文版「课后练习」的编号为准。在个人练习目录中使用教程仓库的本地副本，不在实验室共享仓库上练习。

| 题号 | 要做什么 | 做到什么程度 |
| --- | --- | --- |
| 第 2 题第 1、2 小问 | 克隆课程仓库，查看提交图，找到最后一次修改 README 的提交 | 能从提交图指出当前分支，给出该次提交的短哈希和作者 |
| 第 4 题 | 修改一个已跟踪文件，临时收起改动，再恢复 | 能用 `git status` 对比修改后、收起后、恢复后三个状态，并说明何时用得上 |

其余习题先跳过，不需要向课程仓库提交 PR，也不用重写历史或修改全局配置。

## 接到实验任务时

准备参加工程协作的同学，建议再用一个独立练习仓库走一遍：新建分支 → 修改一个文件 → 用 `git diff` 检查 → 暂存并提交 → 切回主分支合并。先看清每一次提交包含哪些文件，再在真实项目中协作。

## 工程协作案例：Easy AXI Lab

[同步 FIFO](../sync-fifo) 和 [AXI4-Lite](../axi-lite) 使用同一个实验仓库。只学习硬件设计可以下载 ZIP；需要协作时，再参考以下流程。本案例不另设硬件任务，也不要求所有同学 Fork 或发起 Pull Request。

**Fork** 在所选平台创建自己的远端副本，**Clone** 再把这个副本复制到本地。任选 [GitHub 原仓库](https://github.com/eugeci/easy_axi_lab)（[Fork 操作参考](https://blog.csdn.net/xc_zhou/article/details/87984242)）或 [Gitee 镜像](https://gitee.com/eugeci/easy_axi_lab)（[Fork 操作参考](https://www.cnblogs.com/pingguomang/p/18783891)），使用学生任务指定的基线。以下分支名沿用原案例，是示例而非要求：

```bash
# github
git clone https://github.com/<你的账号>/easy_axi_lab.git

# gitee
git clone https://gitee.com/<你的账号>/easy_axi_lab.git

cd easy_axi_lab
git checkout -b feature/my-impl
```

新分支承载自己的修改。把原仓库配置为 `upstream` 后，可以获取并合并上游；示例中使用 `main`，若当次指定其他分支，按实际分支处理。已有 `upstream` 时不重复添加。

```bash
git remote add upstream <原始仓库地址>
git fetch upstream
git merge upstream/main
```

用 `git status`、`git diff` 核对修改后，`commit` 将选定改动记录在本地，`push` 把分支送到自己的远端 `origin`。以 FIFO 为例：

```bash
git add labs/fifo/rtl/sync_fifo.v
git commit -m "完成 FIFO 实现"
git push origin feature/my-impl
```

当团队同意走协作流程且目标仓库允许时，可从自己的分支向原仓库发起 Pull Request，供维护者审阅。原案例目标是 `main`，实际目标以当次通知为准。
