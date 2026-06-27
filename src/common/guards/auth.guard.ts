import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';


import { DBservices } from '../../DB/db.service';
import { TokenService } from '../services';
import { TUser } from '../../DB/models/user/user.model';
import { Request } from 'express';
import { UserRepository } from '../../DB/models/user/user.repository';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private userService:UserRepository,
    private TokenService:TokenService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest() ;

    const authorization = request.headers.authorization;

    if (!authorization) {
      throw new NotFoundException('token not found');
    }

    if (!authorization.startsWith('dash')) {
      throw new BadRequestException('invalid bearer key');
    }

    const token = authorization.split(' ')[1];

    const decoded: any = this.TokenService.verify( token );

    /*const isBlacklisted = await this.tokenService.findOne({
      jti: decoded.jti,
    });

    if (isBlacklisted) {
      throw new UnauthorizedException(
        'token is invalid (logged out)',
      );
    }*/

    const user = await this.userService.findById(decoded.id);

    if (!user) {
      throw new NotFoundException('user not found');
    }
/*
    if (
      user.changeCredentialsTime?.getTime() >
      decoded.iat * 1000
    ) {
      throw new UnauthorizedException('Token is expired');
    }

    if (user.isDeleted) {
      throw new BadRequestException(
        'account deactivated please login first',
      );
    }

    if (
      user.bannedUntil &&
      user.bannedUntil > new Date()
    ) {
      throw new ForbiddenException(
        'your account is temporarily banned',
      );
    }

    if (
      user.deletedAt &&
      user.deletedAt.getTime() > decoded.iat * 1000
    ) {
      throw new BadRequestException('token is destroyed');
    }*/

    request.authUser = user;
    request.decoded = decoded;

    return true;
  }
}