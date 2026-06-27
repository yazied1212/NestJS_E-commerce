import { Global, Module } from "@nestjs/common";
import { AuthController } from "./auth.controller";
import { AuthService } from "./auth.service";
import { TokenService } from "../common";
import { JwtService } from "@nestjs/jwt";
import { AuthGuard } from "../common/guards/auth.guard";
import { UserRepository } from "../DB/models/user/user.repository";
import { OtpRepository } from "../DB/models/otp/otp.repository";
import { User } from "../DB/models/user/user.model";
import { OTP } from "../DB/models/otp/otp.model";

@Global()
@Module({
   imports: [User,OTP],
    controllers:[AuthController],
    providers:[AuthService,TokenService,JwtService,AuthGuard,UserRepository,OtpRepository],
    exports:[UserRepository,AuthGuard,JwtService,TokenService,User]

})
export class AuthModule{}