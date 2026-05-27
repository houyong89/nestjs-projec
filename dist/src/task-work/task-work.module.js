"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskWorkModule = void 0;
const common_1 = require("@nestjs/common");
const task_work_controller_1 = require("./task-work.controller");
const task_work_service_1 = require("./task-work.service");
let TaskWorkModule = class TaskWorkModule {
};
exports.TaskWorkModule = TaskWorkModule;
exports.TaskWorkModule = TaskWorkModule = __decorate([
    (0, common_1.Module)({
        controllers: [task_work_controller_1.TaskWorkController],
        providers: [task_work_service_1.TaskWorkService],
    })
], TaskWorkModule);
//# sourceMappingURL=task-work.module.js.map