import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';

import {UserSaveDto} from './requests/users.save-dto.js';
import {UserDto} from './responses/users.dto.js';
import {User} from '../users.entity.js';
import { ROLE } from '../enums/role.enum.js';

@Injectable()
export class UsersMapper {
    // клиент будет делать запрос на создане пользываетеля с таким обьектом entity
    async mapDtoToEntity (userSaveDto: UserSaveDto): Promise<User> {
        const entity: User = new User();

        entity.email = userSaveDto.email;
        entity.password = await bcrypt.hash(userSaveDto.password, 10); // Promise<string> - хэшируем пароль перед сохранением в БД, passwort => "hash code"
        entity.name = userSaveDto.name;
        entity.role = ROLE.CLIENT;
        entity.active = true;

        return entity;
    }

    // Сервер будет отвичать на клиент с таким dto обьектом
    mapEntityToDto (entity: User): UserDto {
        if(!entity) {
            return new UserDto();
        }

        const dto: UserDto = new UserDto();
        dto.id = entity.id;
        dto.name = entity.name;
        dto.email = entity.email;
        dto.role = entity.role;

        return dto;
    }

    mapEntityListToDtoList (entityList: User[]): UserDto[] {
        return entityList.map((userObj: User) => this.mapEntityToDto(userObj));
    }
}