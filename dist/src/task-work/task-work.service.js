"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskWorkService = void 0;
const common_1 = require("@nestjs/common");
let TaskWorkService = class TaskWorkService {
    getTaskWorksRange(num) {
        const data = Array.from({ length: num }, (_, i) => String(i + 1));
        console.log('参数', num, '返回值', data);
        return {
            code: 200,
            msg: '请求成功',
            data,
        };
    }
};
exports.TaskWorkService = TaskWorkService;
exports.TaskWorkService = TaskWorkService = __decorate([
    (0, common_1.Injectable)()
], TaskWorkService);
//# sourceMappingURL=task-work.service.js.map