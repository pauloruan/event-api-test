import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { IEventEntity } from '../interfaces/IEventEntity';
import { Event, EventDocument } from '../schema/events.schema';

@Injectable()
export class CreateEventRepository {
  constructor(
    @InjectModel(Event.name) private eventModel: Model<EventDocument>,
  ) {}

  async execute(event: IEventEntity): Promise<IEventEntity> {
    const createdEvent = new this.eventModel(event);
    await createdEvent.save();
    return createdEvent.toObject();
  }
}
