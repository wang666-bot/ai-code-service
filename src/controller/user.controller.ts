import { Controller, Get, Inject,  Post } from "@midwayjs/core";
import { UserService } from "../service/user.service";

@Controller('/user')
export class userController {

    @Inject()
    userService: UserService

    @Get('/home')
    async login(){
        const res = this.userService.getUser();
        return res;
    }

    @Post('/register')
    async register(params){
        const res = this.userService.reginster(params)
        return res
    }
}