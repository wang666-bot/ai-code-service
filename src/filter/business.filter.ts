import { Catch } from '@midwayjs/core';
import { Context } from '@midwayjs/koa';
import { BusinessError } from '../error/custom.error';

@Catch(BusinessError)
export class BusinessErrorFilter {
  async catch(err: BusinessError, ctx: Context) {
    // 业务错误会到这里
    return {
      success: false,
      code: err.status,
      message: err.message,
      data: null,
    };
  }
}