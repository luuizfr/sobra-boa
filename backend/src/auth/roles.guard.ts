import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { Perfil } from "@prisma/client";
import { ROLES_KEY } from "./roles.decorator";

/** Guard de autorização por perfil (doador / entidade / admin). */
@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const perfis = this.reflector.getAllAndOverride<Perfil[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!perfis || perfis.length === 0) return true;
    const { user } = context.switchToHttp().getRequest();
    return !!user && perfis.includes(user.perfil);
  }
}
