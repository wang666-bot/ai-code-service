import { Provide } from '@midwayjs/core';
// import { IUserOptions } from '../interface';
import { User } from '../entity/user.entity'; 
import { InjectEntityModel } from '@midwayjs/typeorm';
import { Repository } from 'typeorm';
// import { UUID } from 'typeorm/driver/mongodb/bson.typings';

@Provide()
export class UserService {

  @InjectEntityModel(User)
  userModel : Repository<User>

  async getUser() {
    return {
      uid: '111',
      username: 'mockedName',
      phone: '12345678901',
      email: 'xxx.xxx@xxx.com',
    };
  }

  async reginster(params){
    const user = new User();
    user.userName = params.name
    user.userPassword = params.userPassword
    user.userRole = 'user'
    const res = this.userModel.save(user)
    return res

  }

  async login(params){

  }
}
