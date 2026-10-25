import { createParamDecorator, ExecutionContext } from "@nestjs/common";

/** Retorna o usuário autenticado (preenchido pela estratégia JWT). */
export const GetUser = createParamDecorator((_data: unknown, ctx: ExecutionContext) => {
  return ctx.switchToHttp().getRequest().user;
});
