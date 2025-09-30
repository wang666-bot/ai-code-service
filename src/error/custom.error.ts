import { HttpStatus, MidwayHttpError } from '@midwayjs/core';

/**
 * 业务错误基类
 */
export class BusinessError extends MidwayHttpError {
  constructor(message: string, status: number = HttpStatus.BAD_REQUEST) {
    super(message, status);
  }
}

/**
 * 参数验证错误
 */
export class ValidationError extends BusinessError {
  constructor(message: string = '参数验证失败') {
    super(message, HttpStatus.BAD_REQUEST);
  }
}

/**
 * 未授权错误
 */
export class UnauthorizedError extends BusinessError {
  constructor(message: string = '未授权') {
    super(message, HttpStatus.UNAUTHORIZED);
  }
}

/**
 * 禁止访问错误
 */
export class ForbiddenError extends BusinessError {
  constructor(message: string = '禁止访问') {
    super(message, HttpStatus.FORBIDDEN);
  }
}

/**
 * 资源不存在错误
 */
export class NotFoundError extends BusinessError {
  constructor(message: string = '资源不存在') {
    super(message, HttpStatus.NOT_FOUND);
  }
}

/**
 * 服务器内部错误
 */
export class InternalServerError extends BusinessError {
  constructor(message: string = '服务器内部错误') {
    super(message, HttpStatus.INTERNAL_SERVER_ERROR);
  }
}