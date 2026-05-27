import { Injectable } from '@nestjs/common';

@Injectable()
export class UserService {
  getUsers() {
    return {
      code: 200,
      msg: '获取用户列表成功',
      data: [],
    };
  }
  addUser() {
    return {
      code: 200,
      msg: '添加用户成功',
      data: {},
    };
  }
}
