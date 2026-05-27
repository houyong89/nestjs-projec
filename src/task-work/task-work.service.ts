import { Injectable } from '@nestjs/common';

@Injectable()
export class TaskWorkService {
  getTaskWorksRange(num: number): any {
    const data = Array.from({ length: num }, (_, i) => String(i + 1));
    console.log('参数', num, '返回值', data);
    return {
      code: 200,
      msg: '请求成功',
      data,
    };
  }
}
