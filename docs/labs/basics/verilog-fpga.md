# Verilog 与 FPGA 开发流程

- 在学习数字电路的同时，我们强烈建议各位同学也一并通过[HDLBits](https://hdlbits.01xz.net/wiki/Main_Page)进行在线的Verilog基础语法练习；除了在线练习，也可以在vivado等可进行Verilog仿真的工具上用代码对自己学习到的各类数字电路图进行功能等价的代码描述，并且呈现与logisim现象完全一致的仿真结果。

- 对于FPGA的学习，我们主要使用Xilinx的FPGA开发板，至少需要学会在vivado进行仿真\+综合\+布局布线的流程，对于手上有 FPGA 开发板的同学，还需掌握将生成的比特流（Bitstream）烧录到板卡并上板验证的完整步骤。没有开发板的同学可于开学后前往实验室使用板卡进行练习。

## **HDLBits使用建议**

![HDLBits 练习目录](./assets/learning-route/hdlbits.png)

我们不对大家的HDLBits进度做出要求，仅作为一种辅助学习资源进行推荐，可以通过“Verilog Language”这个章节快速掌握基础语法，提高学习效率；后续关于circuit的章节可以挑选一些练习题去做，组合逻辑题目适当练习即可，时序逻辑部分重点掌握状态机的代码写法。

> ✍️ AI时代，学习编程语言的成本其实很低，如果只是要掌握语法和关键字，几个小时就能学会。但是Verilog作为硬件描述语言，其背后的思维模式和大家以往的认知可能会有很大差异，需要亲自上手多实践才能熟练，HDLBits的练习章节完全可以满足大家的需要

## **参考资源**

在此列出一些文档和教程，建议按照文档的内容跟练，任选其一即可：

[\[野火\]FPGA Verilog开发实战指南——基于Altera EP4CE10 征途Mini开发板 文档](https://doc.embedfire.com/fpga/altera/ep4ce10_mini/zh/latest/fpga/First_knowledge_FPGA.html),推荐阅读学习"基础入门篇"的1到11章；

群文件“\[正点原子\]达芬奇之FPGA开发指南V2\.2\.pdf”

[【Verilog语法—HDLbits练习basics部分】](https://www.bilibili.com/video/BV1o7rrBjEvL/?share_source=copy_web&vd_source=6af02bd62e87634024ca82f448bec047)

[【【零基础轻松学习FPGA】小梅哥Xilinx FPGA基础入门到项目应用培训教程】 ](https://www.bilibili.com/video/BV1va411c7Dz/?share_source=copy_web&vd_source=6af02bd62e87634024ca82f448bec047)，学到10章节即可；

[【【野火】FPGA系列教学视频，真正的手把手教学，“波形图”教学法，现场画波形图写代码，硬件基于野火FPGA EP4CE10征途系列开发板，已完结】](https://www.bilibili.com/video/BV17z411i7er/?share_source=copy_web&vd_source=6af02bd62e87634024ca82f448bec047)，学到第13讲即可。

## 学习资料的选择

我们在前面的章节末尾有列出一些参考的学习资源，也许大家在以前常常通过看网课视频的方式学习知识，但是在FPGA的开发实践中，最权威、最直接的学习材料实际上是各类芯片数据手册、开发板或IP核的用户指南和Xilinx等厂商的官方文档。因此，我们建议大家学会从文档中学习新知识，视频教程作为辅助参考即可。尽早养成阅读文档的习惯，会让后续的学习效率事半功倍。
