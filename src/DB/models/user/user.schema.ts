import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { gender, provider, roles } from "../../../common/index";
import * as bcrypt from "bcrypt"


//schema
@Schema({timestamps:true,versionKey:false})
export class user{
    @Prop({
          type: String,
          enum: [provider.google, provider.system],
          default: provider.system,
        })
        provider!:string
    @Prop({type:String,required:true,unique: [true, "name already exists"],
      minlength: 2,
      maxlength: 25,})
    userName!:string;
     @Prop({type:String,required:true,unique: [true, "email already exists"],
      lowercase: true,})
    email!:string;
     @Prop({type:String,required:function (this: user) {
        return this.provider === provider.system ? true : false;
      },})
    password!:string;
    @Prop({
          type: String,
          required: function (this: user) {
            return this.provider === provider.system ? true : false;
          },
          unique: [true, "phone already exists"],
        })
    phoneNumber!:string
    @Prop({ type: String, enum: gender })
    gender!:string
    @Prop({type:Boolean,default:false})
    isConfirmed!:boolean
    @Prop({type:{
          secure_url: { type: String, default: "" },
          public_id: { type: String, default: "" }
        }})
    pfp!:{ secure_url: string; public_id: string }
    
    @Prop({ type: String, enum: Object.values(roles), default: roles.user })
    role!:string

    @Prop({type: Boolean, default: false})
    twoStepVerification!:boolean
}
export const userSchema=  SchemaFactory.createForClass(user)


//middleware
userSchema.pre("save", function () {
  if (this.isModified("password")) {
    this.password = bcrypt.hashSync(this.password,10);
  }
});

userSchema.pre("findOneAndUpdate", function (next) {
  const update = this.getUpdate() as any;
  if (update.password) {
    update.password = bcrypt.hashSync(update.password,10);
   // update.lastPassUpdate = Date.now();
  }
});

