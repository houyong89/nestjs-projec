import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
// import { ConfigEnum } from '../enum/cnfig.enum';

@Injectable()
export class UserService {
  constructor(private readonly configService: ConfigService) {}
  getUsers() {
    const db: unknown = this.configService.get('db');
    console.log('>>', db);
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
