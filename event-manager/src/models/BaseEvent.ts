import { IEvent } from "../interfaces/IEvent";
import { EventCategory } from "../enums/EventCategory";

export abstract class BaseEvent implements IEvent 
{
    constructor(
        private readonly id: number,
        private name: string,
        private location: string,
        private date: Date,
        private readonly category: EventCategory
    ) {}

    getId(): number 
    {
        return this.id;
    }

    getName(): string 
    {
        return this.name;
    }

    getLocation(): string 
    {
        return this.location;
    }

    getDate(): Date 
    {
        return this.date;
    }

    getCategory(): EventCategory 
    {
        return this.category;
    }

    setName(name: string): void 
    {
        this.name = name;
    }

    setLocation(location: string): void 
    {
        this.location = location;
    }

    setDate(date: Date): void 
    {
        this.date = date;
    }

    abstract getDescription(): string;
}