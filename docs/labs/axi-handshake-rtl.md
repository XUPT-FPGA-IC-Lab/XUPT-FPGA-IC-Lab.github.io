# FIFO 与 AXI4-Lite RTL 补全任务

::: warning 建设中
本文档仍处于草稿阶段，内容与实验要求可能调整，仅供参考。具体任务安排与验收要求以实验室确认发布的版本为准。
:::

本任务包含两个实验：**Sync FIFO** 和 **AXI4-Lite Slave**。在已有代码接口和框架的基础上，补全两个模块的 RTL 功能，理解 valid-ready 握手、FIFO 数据缓存和 AXI4-Lite 寄存器读写。

本版本不要求使用 Git，也不考察 Fork、分支管理或 Pull Request。

## 实验前必读：AXI 总线的用途

开始编写 RTL 前，请先按下面的顺序阅读资料，了解 AXI 在 FPGA 和 SoC 系统中用于连接处理器、存储器和外设 IP 的作用，以及为什么需要统一的通信接口。

1. [AMD/Xilinx 官方教程：The AXI Protocol](https://github.com/Xilinx/axi-packaging-and-linux-driver/blob/main/1_axi_packaging.md#the-axi-protocol)：先阅读 Introduction 中的 AXI 协议介绍，了解 AXI 的应用场景、三类接口和五个通道。后续 IP 封装与驱动部分可自行拓展，不属于本次任务要求。
2. [AMD/Xilinx《Vivado AXI Reference Guide》（UG1037）](https://www.amd.com/content/dam/xilinx/support/documents/ip_documentation/axi_ref_guide/latest/ug1037-vivado-axi-reference-guide.pdf)：重点阅读第 1 章 Introducing AXI for Vivado，建立整体认识；结合附录 A 的信号说明查阅 AXI4-Lite 接口。无需在实验开始前通读整本手册。
3. [AMD：AMBA AXI4 Interface Protocol 概览](https://www.amd.com/en/products/adaptive-socs-and-fpgas/intellectual-property/axi.html)：对照阅读 AXI4、AXI4-Lite 和 AXI4-Stream 的定位，巩固不同接口的用途。

阅读后，应能用自己的话回答以下问题：

- AXI 解决了片上模块之间通信的什么问题？处理器如何通过总线访问外设寄存器？
- AXI4、AXI4-Lite 和 AXI4-Stream 分别适合什么场景？为什么本实验的寄存器读写采用 AXI4-Lite？
- 内存映射访问与流式传输有什么区别？为什么配置控制寄存器和连续传输图像数据可能使用不同接口？
- AW、W、B、AR、R 五个通道分别传递什么信息？valid-ready 握手如何协调发送与接收？

本实验重点实现 AXI4-Lite 的单次寄存器访问；AXI4 的突发传输等高级特性只需建立概念。

## 获取实验代码

下载实验代码压缩包并解压:

- [GitHub 实验代码](https://github.com/eugeci/easy_axi_lab)
- [Gitee 实验代码镜像](https://gitee.com/eugeci/easy_axi_lab)

在仓库页面选择下载 ZIP 或压缩包即可，无需执行 Git 命令。环境搭建和仿真命令参见代码包中的 README。

## 你要做什么

仓库里有两个 RTL 模块，代码接口与框架已经搭好，这是两个待完成的模块路径：

- `labs/fifo/rtl/sync_fifo.v`
- `labs/axi_lite/rtl/axi_lite_slave.v`

补全上述两个文件中尚未实现的 RTL 逻辑，保持顶层模块名称、参数和端口接口与代码框架一致。Testbench 已与 RTL 顶层模块对接，默认不需要修改；不要通过修改测试用例或 Checker 绕过检查。

完成顺序：先实现同步 FIFO，再实现 AXI4-Lite 从设备。两个模块均为本任务的必做内容。

## Valid-Ready 握手

这是整个实验的核心。在真实的数字系统中，两个模块之间不能假设对方永远就绪——发送方可能数据还没准备好，接收方可能还在处理上一笔数据。如果不管对方状态直接发，数据就丢了。valid-ready 握手解决了这个问题：双方各用一根信号线通知对方自己的状态，只在两边都准备好的那一拍才传数据。学会这套机制之后，你会发现很多模块之间的通信都是这样设计的，你也可以在自己的设计中使用它。

模块之间的数据传输通过 valid-ready 握手完成。以下规则适用于本实验中的 FIFO 通道和 AXI 通道：

- 当 `valid` 与 `ready` 在同一上升沿同时为 1 时，数据完成一次传输。
- 发送方不能等待 `ready` 才置位 `valid`；置位后必须维持 `valid` 与数据稳定，直到握手完成。
- 接收方可以根据自身能力决定何时置位 `ready`。AXI 接口需要满足输入和输出之间不存在组合路径的设计要求；本实验建议使用寄存器或缓冲控制生成 `ready`。
- 必须防止两个连接模块之间形成组合环。

FIFO 的两个通道（in/out）和 AXI 的五个通道，都遵循这套握手约定。Checker 会自动检查你有没有违反。

## Sync FIFO

本实验需要结合 valid-ready 握手机制，使用 Verilog 实现一个同步 FIFO 模块。

参数：数据宽度 32 bit，深度 8。实现一个基于 valid-ready 握手的同步 FIFO。

需要了解的概念：

- 同步 FIFO 的基本结构：一块存储数组 + 读写指针
- 指针比地址多 1 bit，用最高位区分空和满
  - 空：`wptr == rptr`
  - 满：最高位不同，低位相同
- `$clog2` 系统函数
- 写：`in_valid && in_ready` 同时为 1 时存入
- 读：`out_valid && out_ready` 同时为 1 时读出
- 思考：FIFO 满了但同一拍发生 pop 时，能不能立即接受 push？这是可选优化，应与框架及测试约定保持一致。

### 测试用例说明

| # | 名称                   | 考察点                           |
| - | ---------------------- | -------------------------------- |
| 1 | reset_behavior         | 复位后 out_valid 必须为 0        |
| 2 | single_push_pop        | 写一个、读一个、数据对得上       |
| 3 | empty_blocks_out_valid | FIFO 空的时候 out_valid 不能拉高 |
| 4 | fill_then_drain        | 填满 8 个再全部读出来            |
| 5 | full_blocks_in_ready   | FIFO 满的时候 in_ready 必须为 0  |

## AXI4-Lite Slave

16 个 32-bit 寄存器，地址范围 `0x00..0x3C`，4 字节对齐。实现一个 AXI4-Lite 从设备。

需要了解的概念：

- AXI4-Lite 有五个独立通道，每个通道有自己的 valid/ready 握手：
  - AW：写地址通道
  - W：写数据通道
  - B：写响应通道
  - AR：读地址通道
  - R：读数据通道
- 写事务流程：AW + W 都握手 → slave 写入寄存器 → 拉 B 通道返回响应
- 读事务流程：AR 握手 → slave 读出寄存器 → 拉 R 通道返回数据
- `wstrb` 是字节使能，4 bit 分别控制 4 个字节是否写入
- `bresp` / `rresp` 本实验中固定为 `OKAY`（2'b00）
- AW 和 W 到达顺序不固定，slave 必须两种情况都支持

### 测试用例说明

| # | 名称                   | 考察点                    |
| - | ---------------------- | ------------------------- |
| 1 | reset_behavior         | 复位后所有通道 valid 为 0 |
| 2 | single_write_b2b_ready | 一次简单写                |
| 3 | single_read_b2b_ready  | 写后读回，数据比对        |
| 4 | write_aw_before_w      | AW 通道先到、W 通道后到   |
| 5 | write_w_before_aw      | W 通道先到、AW 通道后到   |

## 完成要求

- **FIFO**：补全存储数组、读写指针、空满判断和握手控制；数据按写入顺序读出，不丢失、不重复，阻塞期间输出保持稳定。
- **AXI4-Lite**：补全 AW/W 独立接收、寄存器写入、字节使能、写响应、读地址接收和读数据返回；支持 AW 先到、W 先到及两者同时到达。
- B、R 通道被阻塞时，保持响应 valid 及其数据稳定，直到握手完成；防止同一事务重复写入或重复响应。
- 使用框架提供的仿真环境运行两个模块的全部测试，并结合波形定位失败原因。上方测试表列出了主要检查点，实际测试以代码包为准。

## 调试建议

- 跑不过就看波形：`make wave LAB=fifo TC=N`，开 GTKWave 看信号
- checker 报 `valid_dropped_before_handshake` → 你的 valid 拉高后又掉下去了，检查“发送方置位 valid 后必须维持到握手完成”的规则
- 仿真卡住直到 global timeout → 大概率是某个 valid 或者 ready 永远没拉起来
- 数据对不上 → 去 `tb_top.sv` 里看 reference model 怎么算的，对比你的逻辑

## 提交与验收

完成后提交以下内容，无需推送仓库或发起 Pull Request：

- 补全后的 `sync_fifo.v` 和 `axi_lite_slave.v`，保留原目录结构；
- 两个实验的仿真结果或测试日志；
- 简要说明 FIFO 空满判断、握手时指针更新、AW/W 独立接收以及 B/R 通道反压处理的实现思路。

验收时能够结合代码或波形解释一次 FIFO 写入与读出，以及一次 AXI4-Lite 写事务与读事务。

## 参考资料

- AMBA AXI协议手册
- [AXI协议讲解](https://www.bilibili.com/video/BV1mD4y1p7UK/?share_source=copy_web&vd_source=6af02bd62e87634024ca82f448bec047)
