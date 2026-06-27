import { BadRequestException, ConflictException, Injectable, InternalServerErrorException, NotFoundException, UnauthorizedException } from "@nestjs/common";
import { activateAccountDTO, enableTwoStepVerificationDTO, forgetPasswordDTO, googleDTO,  loginDTO, otpDTO, refreshTokenDTO, signupDTO, twoStepLoginDTO, verifyOtpDTO } from "./dto";
import { TUser, User } from "../DB/models/user/user.model";
import { DBservices } from "../DB/db.service";
import { messages, sendEmail, TokenService } from "../common";
import * as bcrypt from "bcrypt"
import { OAuth2Client } from "google-auth-library";
import { generateOtp } from "../common/services/index";
import { UserRepository } from "../DB/models/user/user.repository";
import { OtpRepository } from "../DB/models/otp/otp.repository";

@Injectable()
export class AuthService{

  constructor(private userService:UserRepository,
    private TokenService:TokenService,
    private otpService:OtpRepository
  ){}
async generateAndSendOtp(email: string) {
    const isExist = await this.otpService.findOne({ email });

    if (isExist) {
      throw new ConflictException('User already has OTP');
    }

    const otp = generateOtp(6);
    await this.otpService.create({ email, otp });

    const isSent = await sendEmail({
      to: email,
      subject: 'OTP',
      html: `<p>please enter this code ${otp}</p>`,
    });

    if (!isSent) {
      throw new InternalServerErrorException('Failed to send email');
    }

    return { message: 'OTP sent' };
  }
  

    sendOTP(otpDTO:otpDTO){
      const { email } = otpDTO;
  this.generateAndSendOtp(email);

  return ({
    success: true,
    message: messages.otp.createdSuccessfully,
  });
};
;

async signup(signupDTO:signupDTO){
    
  //create user
  const { email, userName, password, gender, phoneNumber, } = signupDTO;

  

  const createdUser = await this.userService.create({
    userName,
    email,
    password,
    phoneNumber,
    gender,
  });

  
    const token=this.TokenService.sign({id:createdUser._id},{expiresIn:"1m"})
    const link=`http://localhost:3000/auth/activate-account/${token}`
    const isSent=await sendEmail({
        to:email,
        subject:"activate your account",
        html:`<p>to activate your account please click<a href=${link}>here</a></p>`
    })
    if(!isSent){
        throw new BadRequestException("fail to send email please try again")
    }

  //res
  return ({
    success: true,
    message: messages.user.createdSuccessfully,
    createdUser,
  });
};




async login(loginDTO:loginDTO){
    
  const { email, password } = loginDTO;

  const emailExists = await this.userService.findOne({ email: email });
  if (!emailExists) {
   throw new ConflictException(messages.user.invalidEorP);
  }

  const match = bcrypt.compareSync(password, emailExists.password);
  if (!match) {
   throw new ConflictException(messages.user.invalidEorP );
  }

   if(emailExists.isConfirmed===false){
       throw new BadRequestException("please activate your account",)
    }

  /*if (emailExists.isDeleted === true) {
    emailExists.isDeleted = false;
    await emailExists.save();
  }*/

 /* if (emailExists.twoStepVerification === true) {
    generateAndSendOtp(emailExists.email);
    return ({
      success: true,
      message: messages.otp.createdSuccessfully,
    });
  }*/

  const accessToken = this.TokenService.sign(
     { id: emailExists._id },
    { expiresIn: "1h" },
  );
  const refreshToken = this.TokenService.sign(
    { id: emailExists._id },
    { expiresIn: "1y" },
  );

  return ({
    success: true,
    message: messages.user.login,
    accessToken: accessToken,
    refreshToken: refreshToken,
  });
;


}


async verifyGoogleToken(idToken){
    const client = new OAuth2Client();
  const ticket = await client.verifyIdToken({
    idToken,
    audience: process.env.CLIENT_ID,
  });
  const payload = ticket.getPayload();
  return payload;
}
//login with google

async googleLogin(googleDTO:googleDTO){
  
  const { idToken } = googleDTO;
 const payload = await this.verifyGoogleToken(idToken);

if (!payload) {
  throw new UnauthorizedException("Invalid Google token");
}
const { email, picture, name } = payload;
  let emailExists = await this.userService.findOne({ email });
  if (!emailExists) {
    emailExists = await this.userService.create({
      email,
      /*profilePicture: picture*/
      userName: name,
      provider: "google",
    });
  }

  const accessToken = this.TokenService.sign(
     { id: emailExists._id },
     { expiresIn: "1h" },
  );
  const refreshToken = this.TokenService.sign(
     { id: emailExists._id },
     { expiresIn: "1y" },
  );

  /*if (emailExists.isDeleted === true) {
    emailExists.isDeleted = false;
    await emailExists.save();
  }*/

  return ({
    success: true,
    message: messages.user.login,
    accessToken: accessToken,
    refreshToken: refreshToken,
  });
};

async twoStepLogin(twoStepLoginDTO:twoStepLoginDTO){
    const { otp, email } = twoStepLoginDTO;
    const otpMatch = await this.otpService.findOne({ email: email, otp: otp });
  if (!otpMatch) {
   throw new UnauthorizedException("invalid code");
  }

  const emailExists = await this.userService.findOne({ email: email });
  if(!emailExists){
    throw new NotFoundException(messages.user.notFound)
  }
  const accessToken = this.TokenService.sign(
     { id: emailExists._id },
     { expiresIn: "1h" },
  );
  const refreshToken = this.TokenService.sign(
 { id: emailExists._id },
    { expiresIn: "1y" },
  );

  return ({
    success: true,
    message: messages.user.login,
    accessToken: accessToken,
    refreshToken: refreshToken,
  });

}

async activateAccount(activateAccountDTO:activateAccountDTO){
const {token} = activateAccountDTO;
  const { id, error } = this.TokenService.verify(token);
  if (error) {
   throw new((error.message));
  }

  const user = await this.userService.findByIdAndUpdate(id, { isConfirmed: true });
  if (!user) {
   throw new NotFoundException(messages.user.notFound);
  }

  return ({
    success: true,
    message: "account activated successfully",
  });
};


  async refreshToken(refreshTokenDTO:refreshTokenDTO){
    {
  const { refreshToken } = refreshTokenDTO;
  const { error, id, iat } = this.TokenService.verify(refreshToken);

  if (error) {
   throw new BadRequestException(error.message);
  }

  const user = await this.userService.findById(id);
  /*
  if (user.lastPassUpdate && user.lastPassUpdate.getTime() > iat * 1000) {
   throw new(("please log in again"));
  }*/

  const accessToken = this.TokenService.sign(
     { id: id },
    { expiresIn: "1h" },
  );

  return ({
    success: true,
    accessToken: accessToken,
  });
};
  }
  


  async verifyOtp(verifyOtpDTO:verifyOtpDTO){
    const { email, otp } = verifyOtpDTO;

  const otpMatch = await this.otpService.findOne({ email: email, otp: otp });
  if (!otpMatch) {
   throw new UnauthorizedException("invalid code");
  }

  return ({
    success: true,
    message: "otp verified successfully",
  });
};
  

async forgetPassword(forgetPasswordDTO:forgetPasswordDTO){
    const { newPassword, email } = forgetPasswordDTO;

  const user = await this.userService.findOneAndUpdate(
    { email: email },
    { password: newPassword },
  );
  if (!user) {
   throw new NotFoundException(messages.user.notFound);
  }

  return ({
    success: true,
    message: "password updated successfully",
  });
};

  
async twoStepVerificationSendOtp(user:TUser){
    {
  this.generateAndSendOtp(user.email);
  return ({
    success: true,
    message: messages.otp.createdSuccessfully,
  });
};
}
  
async verify2Step(enableTwoStepVerificationDTO:enableTwoStepVerificationDTO,user:TUser){
    {
  const { otp } = enableTwoStepVerificationDTO;
  const otpMatch = await this.otpService.findOne({ email: user.email, otp: otp });
  if (!otpMatch) {
   throw new ConflictException("invalid code" );
  }



  user.twoStepVerification = true;
  await user.save();

  return ({
    success: true,
    message: "2 step verification enabled successfully",
  });
};
}
}
