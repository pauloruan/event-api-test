import { Body, Controller, Post } from '@nestjs/common';
import { IEventEntity } from './interfaces/IEventEntity';
import { CreateEventService } from './services/create-event.service';

@Controller('event')
export class EventController {
  constructor(private readonly createEventService: CreateEventService) {}

  @Post('create')
  async create(@Body() event: IEventEntity): Promise<string> {
    return this.createEventService.execute(event);
  }
}
