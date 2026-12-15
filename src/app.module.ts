import { Module } from '@nestjs/common';

import { CarsModule } from './modules/cars/cars.module.js';
import { PoliciesModule} from './modules/policies/policies.module.js';
import { UsersModule } from './modules/users/users.module.js';
import {DBModule} from './utils/db.js'
import AuthModule from './modules/auth/auth.module.js';

@Module({
  imports: [DBModule, AuthModule, CarsModule, PoliciesModule, UsersModule],
})
export class AppModule {}
