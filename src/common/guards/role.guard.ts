import {
  CanActivate,
  ExecutionContext,
  Injectable,
  ForbiddenException,
  mixin,
  Type,
} from "@nestjs/common";

export const RolesGuard = (allowedRoles: string[]): Type<CanActivate> => {
  @Injectable()
  class RoleGuardMixin implements CanActivate {
    canActivate(context: ExecutionContext): boolean {
      const req = context.switchToHttp().getRequest();

      if (!allowedRoles.includes(req.authUser.role)) {
        throw new ForbiddenException("Not authorized");
      }

      return true;
    }
  }

  return mixin(RoleGuardMixin);
};