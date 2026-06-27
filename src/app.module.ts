import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './Auth/auth.module';
import { MongooseModule } from '@nestjs/mongoose';
import { CategoryModule } from './dashboard/category/category.module';

@Module({
  imports:[AuthModule,CategoryModule,MongooseModule.forRoot("mongodb://127.0.0.1:27017/nest")],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
