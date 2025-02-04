import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { EventController } from './event.controller';
import { CreateEventRepository } from './repositories/create-event.repositories';
import { Event, EventSchema } from './schema/events.schema';
import { CreateEventService } from './services/create-event.service';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Event.name, schema: EventSchema }]),
  ],
  controllers: [EventController],
  providers: [CreateEventRepository, CreateEventService],
  exports: [CreateEventRepository, CreateEventService],
})
export class EventModule {}
