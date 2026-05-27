import { TaskWorkService } from './task-work.service';
export declare class TaskWorkController {
    private readonly taskWorkService;
    constructor(taskWorkService: TaskWorkService);
    getTaskWorks(num: number): any;
}
