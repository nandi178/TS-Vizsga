import { BaseEvent } from "./BaseEvent";
import { EventCategory } from "../enums/EventCategory";

export class FestivalEvent extends BaseEvent {

    constructor(id: number, name: string, location: string, date: Date, private days: number)
    {
        super(id, name, location, date, EventCategory.FESTIVAL);  
    }

    getDescription(): string {
        return `Fesztivál, időtartam: ${this.days} nap`;
    }
}