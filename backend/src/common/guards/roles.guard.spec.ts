import { ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Role } from '@prisma/client';
import { RolesGuard } from './roles.guard';

function buildContext(user?: { role: Role }): ExecutionContext {
  return {
    getHandler: () => undefined,
    getClass: () => undefined,
    switchToHttp: () => ({ getRequest: () => ({ user }) }),
  } as unknown as ExecutionContext;
}

describe('RolesGuard', () => {
  const reflector = new Reflector();
  const guard = new RolesGuard(reflector);

  it('laisse passer une route sans @Roles()', () => {
    jest.spyOn(reflector, 'getAllAndOverride').mockReturnValue(undefined);
    expect(guard.canActivate(buildContext({ role: Role.STUDENT }))).toBe(true);
  });

  it('autorise un rôle attendu', () => {
    jest.spyOn(reflector, 'getAllAndOverride').mockReturnValue([Role.COMPANY]);
    expect(guard.canActivate(buildContext({ role: Role.COMPANY }))).toBe(true);
  });

  it('refuse un rôle non autorisé', () => {
    jest.spyOn(reflector, 'getAllAndOverride').mockReturnValue([Role.ADMIN]);
    expect(() => guard.canActivate(buildContext({ role: Role.STUDENT }))).toThrow(ForbiddenException);
  });

  it('refuse une requête sans utilisateur', () => {
    jest.spyOn(reflector, 'getAllAndOverride').mockReturnValue([Role.ADMIN]);
    expect(() => guard.canActivate(buildContext(undefined))).toThrow(ForbiddenException);
  });
});
