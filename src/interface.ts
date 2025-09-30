import { ApiProperty } from '@midwayjs/swagger';

/**
 * @description User-Service parameters
 */
export interface IUserOptions {
  uid: number;
}

/**
 * @description User DTO for request
 */
export class UserDTO {
  @ApiProperty({ description: 'User ID', example: 1 })
  uid: number;
}

/**
 * @description User response DTO
 */
export class UserResponseDTO {
  @ApiProperty({ description: 'User ID', example: 1 })
  uid: number;

  @ApiProperty({ description: 'Username', example: 'mockedName' })
  username: string;

  @ApiProperty({ description: 'Phone number', example: '12345678901' })
  phone: string;

  @ApiProperty({ description: 'Email address', example: 'xxx.xxx@xxx.com' })
  email: string;
}

/**
 * @description Common response wrapper
 */
export class CommonResponse<T> {
  @ApiProperty({ description: 'Success status', example: true })
  success: boolean;

  @ApiProperty({ description: 'Response message', example: 'OK' })
  message: string;

  @ApiProperty({ description: 'Response data' })
  data: T;
}
