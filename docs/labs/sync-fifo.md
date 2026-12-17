# 同步 FIFO 设计

::: warning 建设中
本文档仍处于草稿阶段，内容与实验要求可能调整，仅供参考。具体任务安排与验收要求以实验室确认发布的版本为准。
:::

生产者可能短时间连续送来数据，而消费者不一定持续就绪。FIFO（First In, First Out，先进先出）在有限容量内存放多笔数据，先写入的数据先读出。它可以吸收一段突发数据，但不能依靠有限存储消化持续的速率差。UART 回环是一个应用例子，本实验不要求接入 UART。

## RTL 补全任务

在学生框架中补全 `labs/fifo/rtl/sync_fifo.v`，保持模块名、现有参数和端口不变。默认数据宽度 `DATA_WIDTH = 32`、深度 `DEPTH = 8`，读写共用同一时钟，输入和输出各有一组 [Valid-Ready 接口](./valid-ready)。

- **存储与指针：** 用存储数组保存数据，写指针指向下一个写入位置，读指针指向队首。写入只发生在 `in_valid && in_ready`，读出只发生在 `out_valid && out_ready`；相应指针只在本侧握手后推进。
- **空与满：** 框架用 `$clog2` 计算地址位宽。默认深度为 8，可在地址位之上加一位记录回绕：扩展指针完全相同表示空；地址位相同而回绕位不同表示满。这个用低位作地址、靠自然二进制回绕的做法适用于大于 1 的 2 的幂深度，不是所有 FIFO 的通用限制。
- **边界行为：** 复位后为空，`out_valid = 0`；空时不输出有效数据，满时 `in_ready = 0`。数据按写入顺序读出，输出被阻塞时有效数据保持稳定，不丢失、不重复。
- **参考实现行为：** 默认配置用当前读指针组合读取队首，不额外插入读寄存器；空时不旁路，第一笔写握手后的队首才可见。既不满也不空时，两个接口若同拍握手可同时推进。满时即使这一拍读出一笔，参考实现也不在同一拍接受写入。满时同拍换入是可讨论的优化，不是本实验要求，不能改变现有测试约定。

### 获取实验代码

使用 `easy_axi_lab` 的学生框架（`main`）。从 [GitHub](https://github.com/eugeci/easy_axi_lab) 或 [Gitee 镜像](https://gitee.com/eugeci/easy_axi_lab) 下载 ZIP 并解压即可，不要求用 Git；版本不一致时，以当次任务指定版本为准。安装工具和环境说明见 [GitHub README](https://github.com/eugeci/easy_axi_lab#readme) 或 [Gitee README](https://gitee.com/eugeci/easy_axi_lab#readme)。如需协作，参见 [Git 工程协作案例](./tools/git#工程协作案例-easy-axi-lab)；不熟悉终端可先查阅 [Linux 命令行基础](./tools/linux)。

## 仿真与调试

在实验仓库的 `sim/` 目录运行：

```bash
make test-fifo             # 运行 FIFO 的全部用例
make wave LAB=fifo TC=2    # 查看第 2 个用例的波形（GTKWave）
```

也可以从仓库根目录用 `make -C labs/fifo/sim test TC=2` 单独运行第 2 个用例，查看 Testbench 和握手 Checker 的原始输出。调试时将推入、读出的实际握手与队列内容对照。

| # | 名称                   | 考察点                           |
| - | ---------------------- | -------------------------------- |
| 1 | reset_behavior         | 复位后 out_valid 必须为 0        |
| 2 | single_push_pop        | 写一个、读一个、数据对得上       |
| 3 | empty_blocks_out_valid | FIFO 空的时候 out_valid 不能拉高 |
| 4 | fill_then_drain        | 填满 8 个再全部读出来            |
| 5 | full_blocks_in_ready   | FIFO 满的时候 in_ready 必须为 0  |

使用框架原有 Testbench 和 Checker，不通过修改它们绕过检查。若见到 `OUT: out_valid dropped before handshake`，检查发送方是否在握手前撤销了 `valid`；若发生超时，沿请求和响应检查 `valid`、`ready` 是否实际相遇；数据不一致时，对照本实验 `tb_top.sv` 的参考模型与实际握手、数据波形。

接下来可以学习 [AXI4-Lite 总线设计](./axi-lite)，把单通道握手的经验用到不同职责的通道上。

想理解 FIFO 底层的地址访问，可以继续学习[存储器与数据访问](./memory)；读写时钟不同时，参见[跨时钟域设计](./cdc)。
