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
function logClass(constructot) {
    console.log('1-Class is Created', constructot.name);
}
let Person = class Person {
    name;
    constructor(name) {
        this.name = name;
    }
};
Person = __decorate([
    logClass,
    __metadata("design:paramtypes", [String])
], Person);
function logClassFactoryWithParam(message) {
    return function (constructot) {
        console.log('2-', constructot.name, message);
    };
}
let Car = class Car {
};
Car = __decorate([
    logClassFactoryWithParam('-is Created')
], Car);
function addTimestamp(constructot) {
    return class extends constructot {
        createdAt = new Date();
    };
}
let Document = class Document {
    title;
    constructor(title) {
        this.title = title;
    }
};
Document = __decorate([
    addTimestamp,
    __metadata("design:paramtypes", [String])
], Document);
const doc = new Document('Hello World');
console.log('3-', doc.title, doc.createdAt);
function replaceConstructor(constructot) {
    return class extends constructot {
        constructor(...args) {
            super(...args);
            console.log('Replace Constructor');
        }
    };
}
let User = class User {
    name;
    constructor(name) {
        this.name = name;
        console.log('User Create');
    }
};
User = __decorate([
    replaceConstructor,
    __metadata("design:paramtypes", [String])
], User);
const user = new User('Alice');
console.log('4-', user.name);
//# sourceMappingURL=1classDecorator.js.map