import { BaseEvent } from "./BaseEvent";
import { EventCategory } from "../enums/EventCategory";

export class ConcertEvent extends BaseEvent {

    constructor(id: number, name: string, location: string, date: Date, private artist: string)
    {
        super(id, name, location, date, EventCategory.CONCERT);
    }
    
    getDescription(): string {
        return `Koncert, fellépő: ${this.artist}`;
    }
}