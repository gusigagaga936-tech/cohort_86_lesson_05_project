import { Module } from "@nestjs/common";
import { JwtModule } from "@nestjs/jwt";

import AuthService from "./auth.service.js";
import AuthController from "./auth.controller.js";
import AuthGuard from "./auth.guard.js";
import RolesGuard from "./roles.guard.js";
import { UsersModule } from "../users/users.module.js";

@Module({
    imports: [UsersModule, JwtModule.register({
        // secret: "b91a3e180f04fdf260ef84a43275da138c87f3b371b6ed6c2a04b4221f77dc12",
        secret: process.env.JWT_SECRET,
        signOptions: { expiresIn: '1D' } // ctr + click (stringValue => typeUnit)
    })],
    controllers: [AuthController],
    providers: [AuthService, AuthGuard, RolesGuard],
    exports: [JwtModule, AuthGuard, RolesGuard],
})
class AuthModule {}

export default AuthModule;