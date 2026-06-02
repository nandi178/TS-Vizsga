import { BaseEvent } from "./BaseEvent";
import { EventCategory } from "../enums/EventCategory";

export class BirthdayEvent extends BaseEvent {

    constructor(id: number, name: string, location: string, date: Date, private celebrant: string)
    {
        super(id, name, location, date, EventCategory.BIRTHDAY);
    }

    getDescription(): string {
        return `Születésnapi esemény, ünnepelt: ${this.celebrant}`;
    }
}