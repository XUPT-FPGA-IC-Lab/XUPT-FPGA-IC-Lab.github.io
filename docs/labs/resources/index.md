# 学习资源与工具

这里整理实验室文档之外常用的学习资料和工具方向，供不同阶段的同学查阅。站内任务仍然是主要学习材料，外部资源用于补充理解和查阅官方文档。

## 学习路线与资料

### 零基础入门

- [实验室零基础学习路线](/labs/basics/)：软件安装、数字电路基础和 Verilog 开发流程。
- [HDLBits](https://hdlbits.01xz.net/)：通过在线题目练习 Verilog 语法和基础时序逻辑设计。
- [Logisim-evolution](https://github.com/logisim-evolution/logisim-evolution)：用原理图方式搭组合逻辑和简单时序电路，适合在写 Verilog 前建立直观认识。

### 数字设计与验证

- [Verilator 官方文档](https://verilator.org/guide/latest/)：开源 Verilog 仿真器，也支持代码检查；适合后续做较大规模仿真时使用。
- [Icarus Verilog](https://github.com/steveicarus/iverilog)：轻量级 Verilog 仿真器，编译运行简单，适合练习和小型实验。
- [GTKWave](https://gtkwave.sourceforge.net/)：查看仿真波形，配合 Icarus Verilog 或 Verilator 定位时序问题。
- [cocotb](https://www.cocotb.org/)：使用 Python 编写测试用例，适合在熟悉基础 Verilog 后了解更灵活的验证方式。

### 计算机体系结构

- [一生一芯](https://ysyx.oscc.cc/docs/)：从数字电路和计算机系统基础出发，逐步使用 RTL 实现 RISC-V 处理器。
- [南京大学 ICS PA 讲义](https://nju-ics-pa.gitbook.io/ics-pa/)：围绕程序在计算机系统中的执行过程，练习 C 语言、汇编、模拟器与处理器设计。
- [CS:APP](https://csapp.cs.cmu.edu/)：Computer Systems: A Programmer's Perspective 配套站点，适合补充程序、内存和系统层次的基础知识。
- [RISC-V 规范](https://riscv.org/technical/specifications/)：RISC-V 指令集和特权架构等官方规范，适合在实现处理器时查阅。

### FPGA 与接口参考

- [AMD/Xilinx 文档中心](https://docs.amd.com/)：Vivado、IP 核和器件手册的官方入口。
- [AMBA AXI 规范](https://developer.arm.com/documentation/ihi0022/latest/)：AXI 协议和通道握手的官方说明，配合站内 AXI4-Lite 任务查阅。
- [VGA 时序参考](http://tinyvga.com/vga-timing)：常见分辨率的行场同步参数，配合 VGA 显示实验使用。

### 竞赛与项目

- [全国大学生集成电路创新创业大赛](https://univ.ciciec.com/)：集创赛官网通知和赛题信息。
- [全国大学生嵌入式芯片与系统设计竞赛](https://www.socchina.net/)：嵌入式芯片与系统设计竞赛官网。
- [全国大学生计算机系统能力大赛 CPU 设计赛](https://www.nscscc.com/)：CPU 设计赛官网通知与技术资料。

## 工具方向指引

不需要在入门阶段把所有工具都装一遍。先按站内实验要求使用基础工具，遇到具体需求再补充即可。

| 阶段 / 用途 | 常见工具 | 说明 |
| --- | --- | --- |
| 数字电路入门 | Logisim-evolution | 用原理图搭电路，观察组合逻辑和时序逻辑的行为 |
| FPGA 开发全流程 | Vivado | 实验室常用工具，覆盖仿真、综合、实现、上板和调试；安装见[软件安装与使用](/labs/basics/software) |
| 轻量仿真 | Icarus Verilog + GTKWave | 写法简单、启动快，适合基础 Verilog 练习和看波形 |
| 进阶仿真与验证 | Verilator、cocotb、ModelSim | 适合代码规模变大后做更高效的仿真和测试用例组织 |
| 版本管理 | Git | 管理代码、提交记录和协作修改，见 [Git 基础使用](/labs/tools/git) |
| 开源 EDA 生态 | Yosys、nextpnr、OpenROAD | 了解开源综合、布局布线和数字后端流程，学有余力时再探索 |
| 系统与处理器学习 | 一生一芯、PA 讲义 | 从程序执行和 RTL 实现角度深入理解处理器与计算机系统 |

## 使用建议

- 优先阅读官方文档和规范，遇到问题时再结合教程或示例理解。
- 先在仿真中验证想法，再进行综合和上板，减少盲目调试。
- 外部资料按需查阅即可，不必追求一次看完；遇到链接失效或内容疑问可以在实验室群内反馈。
