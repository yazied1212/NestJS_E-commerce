import { IsEmail, IsEnum, IsNotEmpty, IsNumber, isNumber, IsString, Length, length, Matches, } from "class-validator";
import { gender } from "../../common";

export class signupDTO{
    @IsString()
    @IsNotEmpty()
    userName!:string;
    @IsEmail()
    @IsNotEmpty()
    email!:string;

    @IsNotEmpty()
     @IsString()
    password!:string;
    @IsString()
    @Matches(/^[0-9]{10,15}$/, { message: 'invalid phone number' })
    phoneNumber!:string

    @IsString()
    @IsEnum(gender)
    gender!:string

    @IsString()
     @IsNotEmpty()
    role!:string

}

export class googleDTO{
    @IsNotEmpty()
    @IsString()
    idToken!:string
}
export class otpDTO{
    @IsEmail()
    @IsNotEmpty()
    email!:string;
}
export class loginDTO{
    @IsEmail()
    @IsNotEmpty()
    email!:string;

    @IsNotEmpty()
     @IsString()
     
    password!:string;

}
export class refreshTokenDTO{
    @IsNotEmpty()
    @IsString()
    refreshToken!:string
}
export class verifyOtpDTO{
    @IsEmail()
    @IsNotEmpty()
    email!:string;

    @IsString()
    @Length(6, 6)
    otp!:string
}
export class forgetPasswordDTO{
    @IsEmail()
    @IsNotEmpty()
    email!:string;
    @IsNotEmpty()
    @IsString()
    newPassword!:string
}
export class enableTwoStepVerificationDTO{
    @IsString()
    @Length(6, 6)
    otp!:string
}

export class twoStepLoginDTO{ 
    @IsEmail()
    @IsNotEmpty()
    email!:string;

    @IsString()
    @Length(6, 6)
    otp!:string
}

export class activateAccountDTO{
    @IsString()
    @IsNotEmpty()
    token!:string
}