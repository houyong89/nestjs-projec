import { Controller, Get, Query } from '@nestjs/common';
import { TaskWorkService } from './task-work.service';

@Controller('task-work')
export class TaskWorkController {
  constructor(private readonly taskWorkService: TaskWorkService) {}
  @Get('/range')
  getTaskWorks(@Query('num') num: number): any {
    console.log('num', num);
    return this.taskWorkService.getTaskWorksRange(num);
  }
}
