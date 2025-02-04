import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EventModule } from './event/event.module';

@Module({
  imports: [
    EventModule,
    MongooseModule.forRoot(
      `mongodb+srv://ruanpr182:2tQb3JRIf9KFIeld@coverage.r7yqx.mongodb.net/?retryWrites=true&w=majority&appName=coverage`,
    ),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
