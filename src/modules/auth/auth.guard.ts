// auth.guard - это охранник для нашего бэкенд сервера. он проверяет аунтифицирован ли пользыватель
// тоесть есть ли у него токен при отправке того или иного запроса на наш бэкенд
// - если запрос Public - то, маршрут публичный и токен не требуется, соответственно пользыватель
// без токена сможет выполнить этот запрос без ошибок
// - если запрос не Public - то маршрут запрос требует токен, при наличии происходит проверка на подлинность и 
// если верификация пройдена, то сервер принемает и отвечает клиенту без ошибок. При отсуствии токена в этом случае
// сервер пришлет ошибку
import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';

import { PUBLIC_KEY } from './auth.decorators.js';
import { UsersService } from '../users/users.service.js';

// CatActivate - это интерфейс (правило), которому должен следовать любой Guard в NestJS.
// он обязывает нас создавать внутри класса метод canActivate(), который вернет true (если пропускает запрос) и false (если запрещает запрос)
@Injectable()
class AuthGuard implements CanActivate {
    constructor (
        private readonly reflector: Reflector, // - специальный помощник, который умеет читать метаданные (скрытые маркеры(наклейки)),
        // оставленные кастомными декораторами
        private readonly jwtService: JwtService,
        private readonly usersService: UsersService,
    ) {}

    // ExecutionContext - интерфейс который типизирует обьект context
    // который хранит всю информацию о текущем запросе о пользывателя
    // например (какой контьроллер вызван, какой метод вызван, какие переданны данные и заголовки и т.д.)
     async canActivate(context: ExecutionContext): Promise<boolean> {
    // isPublic - boolean переменная, котороя проверяет, висит ли на вызываемом маршруте(через HTTP запрос пользователя),
    // "маркер", который отменяет проверку токена. Эти маркеры мы с вами создали в auth.decorators.ts
    // 1. getAllAndOverride - метод, который принимает в качестве аргументов PUBLIC_KEY - строку маркера и
    // массив из вспомогательныйх методов getHandler() и getClass()
    // 2. getHandler() - возвращает конкретный метод, кторый сейчас обраюатывает запрос
    // 3. getClass() -  класс в который этот метод вызывает
    const isPublic = this.reflector.getAllAndOverride<boolean>(PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

        if (isPublic) {
      return true;
    } else {
      // Получаем теккущий запрос от пользователя
      const request = context.switchToHttp().getRequest();
      // Полуаем токен
      //  request.headers.authorization - если придет токен то он придет в формате "Bearer qwek.djzkajdf.jdaf"
      const token: string | null = request.headers.authorization?.split(' ')[1];
      // Если токен отсутствует, то возвращаем ошибку
      if (!token) {
        throw new UnauthorizedException('Token is missing');
      }

        try {
        // Мы проверяем токен на корректность -действительный ли он и не истек ли он
        // Если все ок, то возвращает true, иначе выдаем ошибку
        const payload = await this.jwtService.verifyAsync(token);
        request.user = await this.usersService.getActiveEntityById(payload.sub);
        return true;
      } catch {
        throw new UnauthorizedException('Token is invalid or expired');
      }
    }
  }
}
export default AuthGuard;

// {
// "email": "igor@test.com",
// "password": "Admin-1234",
// "name": "Igor"
// }

// {
// "email": "nikita@test.com",
// "password": "qweRty007"
// }