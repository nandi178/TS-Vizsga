import { Identifiable } from "./Identifiable";
import { EventCategory } from "../enums/EventCategory";

export interface IEvent extends Identifiable {
    getName(): string;
    getLocation(): string;
    getDate(): Date;
    getCategory(): EventCategory;

    setName(name: string): void;
    setLocation(location: string): void;
    setDate(date: Date): void;

    getDescription(): string;
}