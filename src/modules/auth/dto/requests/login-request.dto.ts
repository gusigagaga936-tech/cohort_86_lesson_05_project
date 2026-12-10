import { IsEmail, IsNotEmpty } from "class-validator";

export class LoginRequestsDto {
    @IsNotEmpty()
    @IsEmail()
    email: string;
    @IsNotEmpty()
    password: string;
}