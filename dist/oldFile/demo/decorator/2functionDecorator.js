"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
function log(target, propertyKey, descriptor) {
    const originalMethod = descriptor.value;
    descriptor.value = function (...args) {
        console.log('Before Call', propertyKey, ...args);
        const result = originalMethod.apply(this, args);
        console.log('After Call', propertyKey, ...args, result);
        return result;
    };
}
class Calculator {
    add(a, b) {
        return a + b;
    }
}
__decorate([
    log,
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number]),
    __metadata("design:returntype", void 0)
], Calculator.prototype, "add", null);
const calculatorFun = new Calculator();
console.log('1-', calculatorFun.add(1, 2));
let users = {
    '001': { role: ['admin'] },
    '002': { role: ['member'] },
};
function checkPermission(target, propertyKey, descriptor) {
    const originalMethod = descriptor.value;
    descriptor.value = function (...args) {
        let user = users[args[0]];
        if (user && user.role.includes('admin')) {
            Reflect.apply(originalMethod, this, args);
        }
        else {
            console.log('没有删除的权限');
        }
    };
    return descriptor;
}
class AdminPanel {
    deleteuser(userId) {
        console.log('2-', 'Delete User', userId);
    }
}
__decorate([
    checkPermission,
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AdminPanel.prototype, "deleteuser", null);
const adminPanel = new AdminPanel();
adminPanel.deleteuser('001');
//# sourceMappingURL=2functionDecorator.js.map