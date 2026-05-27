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
require("reflect-metadata");
function required(target, propertyKey) {
    Reflect.defineMetadata('required', true, target, propertyKey);
}
function validator(user) {
    for (const key in user) {
        const required = Reflect.getMetadata('required', user, key);
        if (required && !user[key]) {
            throw new Error(`${key} is required`);
        }
        else {
            console.log(`${key} is required`);
        }
    }
}
class User {
    username = '';
}
__decorate([
    required,
    __metadata("design:type", String)
], User.prototype, "username", void 0);
const user = new User();
user.username = 'hy';
validator(user);
//# sourceMappingURL=3propertyDecorator.js.map