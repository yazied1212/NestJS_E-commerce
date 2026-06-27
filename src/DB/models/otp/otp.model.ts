import { MongooseModule } from "@nestjs/mongoose";
import { otp, otpSchema } from "./otp.schema";
import { Document } from "mongoose";

export const OTP=MongooseModule.forFeature([{name:otp.name,schema:otpSchema}])

export type IOTP=otp&Document