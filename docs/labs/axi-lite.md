---
next: false
---

# AXI4-Lite 总线设计

::: warning 建设中
本文档仍处于草稿阶段，内容与实验要求可能调整，仅供参考。具体任务安排与验收要求以实验室确认发布的版本为准。
:::

CPU 或 SoC 常通过总线访问映射到地址空间的外设寄存器：写入配置或控制位，读回状态。处理器侧是发起访问的主设备，外设侧是提供寄存器的从设备。本实验用 AXI4-Lite 实现这种**单拍、内存映射**访问，暂不涉及 AXI4 的突发传输。建议先学习 [模块间握手与数据传输](./valid-ready)，也可先完成 [同步 FIFO 设计](./sync-fifo) 练习反压；AXI4-Lite 从设备不要求实现 FIFO。

## 实验前必读：AXI 总线的用途

1. [AMD/Xilinx 官方教程：The AXI Protocol](https://github.com/Xilinx/axi-packaging-and-linux-driver/blob/main/1_axi_packaging.md#the-axi-protocol)：先阅读 Introduction 中的 AXI 协议介绍，了解 AXI 的应用场景、三类接口和五个通道。后续 IP 封装与驱动部分可自行拓展，不属于本次任务要求。
2. [AMD/Xilinx《Vivado AXI Reference Guide》（UG1037）](https://www.amd.com/content/dam/xilinx/support/documents/ip_documentation/axi_ref_guide/latest/ug1037-vivado-axi-reference-guide.pdf)：重点阅读第 1 章 Introducing AXI for Vivado，建立整体认识；结合附录 A 的信号说明查阅 AXI4-Lite 接口。无需在实验开始前通读整本手册。
3. [AMD：AMBA AXI4 Interface Protocol 概览](https://www.amd.com/en/products/adaptive-socs-and-fpgas/intellectual-property/axi.html)：对照阅读 AXI4、AXI4-Lite 和 AXI4-Stream 的定位，巩固不同接口的用途。

阅读后，应能用自己的话回答以下问题：

- AXI 解决了片上模块之间通信的什么问题？处理器如何通过总线访问外设寄存器？
- AXI4、AXI4-Lite 和 AXI4-Stream 分别适合什么场景？为什么本实验的寄存器读写采用 AXI4-Lite？
- 内存映射访问与流式传输有什么区别？为什么配置控制寄存器和连续传输图像数据可能使用不同接口？
- AW、W、B、AR、R 五个通道分别传递什么信息？valid-ready 握手如何协调发送与接收？

本实验重点实现 AXI4-Lite 的单次寄存器访问；AXI4 的突发传输等高级特性只需建立概念。

## 五个通道与读写事务

| 通道 | 传输内容 | 方向 |
| --- | --- | --- |
| AW | 写地址 | 主设备 → 从设备 |
| W | 写数据和字节使能 | 主设备 → 从设备 |
| B | 写响应 | 从设备 → 主设备 |
| AR | 读地址 | 主设备 → 从设备 |
| R | 读数据和读响应 | 从设备 → 主设备 |

各通道独立握手，一次通道握手不等于整笔读写完成。**写事务**先分别接收 AW 和 W，允许地址先到、数据先到或同拍到达。从设备收齐两者并处理写入后才发出 B；主设备接收 B 后，写响应传输完成。**读事务**在 AR 握手后译码地址、读取寄存器并返回 R；R 握手后读响应传输完成。B、R 若被反压，要一直保持 `valid` 和对应响应内容，R 还要保持读数据，直到握手。

## RTL 补全任务

补全 `labs/axi_lite/rtl/axi_lite_slave.v`，保持框架模块名和接口不变。实现 AW/W 独立接收、寄存器写入、字节使能、B 写响应、AR 接收和 R 读响应，避免同一事务重复写入或重复响应。

- **寄存器：** 16 个 32 位寄存器，教学地址范围为 `0x00..0x3C`，按 4 字节对齐。原框架复位时将寄存器清零。
- **写使能：** `WSTRB[3:0]` 的每一位分别表示是否写入该字节；未使能的字节保留原值。
- **教学简化：** `BRESP`、`RRESP` 固定为 `OKAY`，不是协议对所有设备的要求。现有参考实现取地址位 `[5:2]` 作为寄存器索引，本实验只按合法对齐地址访问，不要求扩展未对齐、越界或错误响应处理。参考实现每方向最多等待一笔未完成事务（读、写分别处理），不是 AXI4-Lite 通用吞吐量要求。
- **接口边界：** AXI 接口输入和输出之间不能有组合路径；可用已有状态和寄存器控制接收与响应。不要求引入多笔未完成事务、互连或复杂错误处理。

### 获取实验代码

使用 `easy_axi_lab` 的学生框架（`main`）。从 [GitHub](https://github.com/eugeci/easy_axi_lab) 或 [Gitee 镜像](https://gitee.com/eugeci/easy_axi_lab) 下载 ZIP 并解压即可，不要求用 Git；版本不一致时，以当次任务指定版本为准。安装工具和环境说明见 [GitHub README](https://github.com/eugeci/easy_axi_lab#readme) 或 [Gitee README](https://gitee.com/eugeci/easy_axi_lab#readme)。如需协作，参见 [Git 工程协作案例](./tools/git#工程协作案例-easy-axi-lab)；不熟悉终端可先查阅 [Linux 命令行基础](./tools/linux)。

## 仿真与调试

在实验仓库的 `sim/` 目录运行：

```bash
make test-axi              # 运行 AXI4-Lite 的全部用例
make wave LAB=axi TC=4     # 查看 AW 先到用例的波形（GTKWave）
```

也可以从仓库根目录用 `make -C labs/axi_lite/sim test TC=4` 单独查看对应 Testbench 日志。若要一起跑两个实验，在 `sim/` 下执行 `make test`，以两组各自的 PASS/FAIL 摘要为准。分开运行方便定位失败。

| # | 名称                   | 考察点                    |
| - | ---------------------- | ------------------------- |
| 1 | reset_behavior         | 复位后，没有请求时 `bvalid`、`rvalid` 均为 0 |
| 2 | single_write_b2b_ready | 一次简单写                |
| 3 | single_read_b2b_ready  | 写后读回，数据比对        |
| 4 | write_aw_before_w      | AW 通道先到、W 通道后到   |
| 5 | write_w_before_aw      | W 通道先到、AW 通道后到   |

使用框架原有 Testbench 和 Checker，不通过修改它们绕过检查。若见到 `B: bvalid dropped before handshake`，检查发送方是否在握手前撤销了 `valid`；若发生超时，沿请求和响应检查 `valid`、`ready` 是否实际相遇；数据不一致时，对照本实验 `tb_top.sv` 的参考模型与实际握手、数据波形。

当前五个定向用例未单独枚举部分字节写入或各种长时间 B/R 反压；可结合代码、Checker 和波形再理解这些边界，不把它们当作已完整覆盖的用例。可以用这套寄存器接口理解如何配置 UART 或控制 LED；这里不要求做系统集成。AXI4 的突发传输与乱序仅作后续了解。

## 参考资料

- [Arm AMBA AXI 和 ACE 协议规范（IHI 0022H.c）](https://documentation-service.arm.com/static/602a9df190ee6824a1e02b98)：握手与通道依赖见 A3，AXI4-Lite 见 B1。
- [AXI协议讲解](https://www.bilibili.com/video/BV1mD4y1p7UK/?share_source=copy_web&vd_source=6af02bd62e87634024ca82f448bec047)
