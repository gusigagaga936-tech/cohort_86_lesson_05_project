// Создаем кастомные(собственные) декораторы для Nest модулей: @Public и @Roles
// Они нужны, что бы вешать controller невидимые "маркеры" (методпнные) о правилах доступа

// SetMetadata - это встроенная функция NestJS, которая приклеивает к методу или улассу пару ключ-значений (те саные метаданные)
import { SetMetadata } from "@nestjs/common";

import { ROLE } from "../users/enums/role.enum.js";

// PUBLIC_KEY - это переменная, которая хранит название "маркера" (наклейки), которым мы будем привязываеть в controller
export const PUBLIC_KEY = 'isPublic';
// Public - кастомный декоратор. Когда мы привяжем @Public() над методом controller, он приклеит метку PUBLIC: true
// Охранник(Guard) увидит ее пропустит пользывателя без проверки JWT токена ( например процесс регистрации)
export const Public = () => SetMetadata(PUBLIC_KEY, true);

// ROLES_KEY - переменная, хранящая название наклнейки "кщдуы"
export const ROLES_KEY = 'roles';
// @Roles(ROLE.ADMIN, ROLE.AGENT)
// ...roles => roles === [ROLE.ADMIN, ROLE.AGENT]
// декоратор Roles принимает список ролей через запятую. И когда мы будем используем например @Roles(ROLE.ADMIN)
// он приклеет к какому то маршруту или методу метку roles: "ADMIN"
export const Roles = (... roles: ROLE[]) => SetMetadata(ROLES_KEY, roles);

