import { Injectable } from '@nestjs/common';
import { IEventEntity } from '../interfaces/IEventEntity';
import { CreateEventRepository } from '../repositories/create-event.repositories';

@Injectable()
export class CreateEventService {
  constructor(private readonly createEventRepository: CreateEventRepository) {}

  async execute(event: IEventEntity): Promise<string> {
    const result = await this.createEventRepository.execute(event);
    return `Event created with name: ${result.name}.`;
  }
}
