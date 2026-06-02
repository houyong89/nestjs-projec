import cls from 'cli-color';

/**
 * 实现打印日志的功能
 *  格式：[Nest] 72280 - 2026/05/26 14:53:34 LOG [InstanceLoader] AppModule dependencies initialized
 * */
export class Logger {
  static log(message: string, context: string) {
    // 获取时间戳
    const timestamp =
      new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString();
    //获取当前的进程ID
    const processId = process.pid;
    console.log(
      `${cls.red('自定义')}[${cls.green('Nest')}] ${cls.green(processId.toString())} - ${cls.yellow(timestamp)} ${cls.blue(`LOG [${context}]`)} ${message}`,
    );
  }
}
