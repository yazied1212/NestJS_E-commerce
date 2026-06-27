import { Body, Controller, Get, Param, Post, Req, UseGuards, ValidationPipe } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { activateAccountDTO, enableTwoStepVerificationDTO, forgetPasswordDTO, googleDTO, loginDTO, otpDTO, refreshTokenDTO, signupDTO, twoStepLoginDTO, verifyOtpDTO } from "./dto";
import { AuthGuard } from "../common/guards/auth.guard";
import { AuthUser } from "../common/decorators/authUser";
import type { TUser } from "../DB/models/user/user.model";



@Controller("auth")
export class AuthController{
    constructor(private readonly authService:AuthService ){}

    @Post("signup")
    signup(@Body() signupDTO:signupDTO){
        return this.authService.signup(signupDTO)
    };

    @Post("google-login")
    googleLogin(@Body() googleDTO:googleDTO){
        return this.authService.googleLogin(googleDTO)

    }

    @Post("send-otp")
    sendOTP(@Body() otpDTO:otpDTO){
        return this.authService.sendOTP(otpDTO)

    }
    @Post("login")
    login(@Body() loginDTO:loginDTO){
        return this.authService.login(loginDTO)

    }
    @Get("activate-account/:token")
    activateAccount( @Param()activateAccountDTO:activateAccountDTO){
        return this.authService.activateAccount(activateAccountDTO)

    }
    @Post("refresh-token")
    refreshToken(@Body() refreshTokenDTO:refreshTokenDTO){
        return this.authService.refreshToken(refreshTokenDTO)

    }
    @Post("forget-password-verify-otp")
    verifyOtp(@Body() verifyOtpDTO:verifyOtpDTO){
        return this.authService.verifyOtp(verifyOtpDTO)

    }
    @Post("forget-password")
    forgetPassword(@Body() forgetPasswordDTO:forgetPasswordDTO){
        return this.authService.forgetPassword(forgetPasswordDTO)

    }
    @UseGuards(AuthGuard)
    @Get("send-otp-2-step-verification")
    twoStepVerificationSendOtp(@AuthUser() user:TUser){
        return this.authService.twoStepVerificationSendOtp(user)

    }
    @UseGuards(AuthGuard)
    @Post("enable-2-step-verification")
    verify2Step(@Body() enableTwoStepVerificationDTO:enableTwoStepVerificationDTO,@AuthUser() user:TUser){
        return this.authService.verify2Step(enableTwoStepVerificationDTO,user)

    }
    @Post("2-step-login")
   twoStepLogin (@Body() twoStepLoginDTO:twoStepLoginDTO){
        return this.authService.twoStepLogin(twoStepLoginDTO)

   }
}