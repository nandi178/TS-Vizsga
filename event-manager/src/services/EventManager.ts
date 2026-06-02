import { BaseEvent } from "../models/BaseEvent";
import { Participant } from "../models/participant";
import { RegistrationManager } from "./RegistrationManager";
import { EventCategory } from "../enums/EventCategory";
import { Log } from "../decorators/log";
import { isEvent, isParticipant } from "../utils/typeGuard";

export class EventManager {

    private events: Map<number, BaseEvent> = new Map();

    private participants: Map<number, Participant> = new Map();

    private registrations: Map<number, RegistrationManager<Participant>> = new Map();

    @Log
    addEvent(event: BaseEvent): BaseEvent | null 
    {
        if (this.events.has(event.getId())) 
        {
            console.error("Már létezik ilyen ID-jű rendezvény.");
            return null;
        }

        this.events.set(event.getId(), event);

        this.registrations.set(event.getId(), new RegistrationManager<Participant>());

        return event;
    }

    @Log
    removeEvent(eventId: number): boolean 
    {
        if (!this.events.has(eventId)) 
        {
            console.error("Rendezvény nem található.");
            return false;
        }

        this.events.delete(eventId);
        this.registrations.delete(eventId);

        return true;
    }

    @Log
    updateEvent(eventId: number, newName: string, newLocation: string, newDate: Date): BaseEvent | null 
    {
        const event = this.events.get(eventId);

        if (!isEvent(event)) {
            console.error("Rendezvény nem található.");
            return null;
        } 

        event!.setName(newName);
        event!.setLocation(newLocation);
        event!.setDate(newDate);

        return event!;
    }

    @Log
    addParticipant(participant: Participant): Participant | null
    {
        if (this.participants.has(participant.getId())) 
        {
            console.error("Már létezik ilyen ID-jű résztvevő.");
            return null;
        }

        this.participants.set(participant.getId(), participant);

        return participant;
    }

    @Log
    registerParticipant(eventId: number, participantId: number): void 
    {
        const event = this.events.get(eventId);
        const participant = this.participants.get(participantId);

        if (!isEvent(event) || !isParticipant(participant)) 
        {
            console.error("Rendezvény vagy résztvevő nem található.");
            return;
        }

        const registrationManager = this.registrations.get(eventId);

        if (!registrationManager) 
        {
            console.error("Regisztrációs lista nem található.");
            return;
        }

        registrationManager.addItem(participant!);
    }

    @Log
    removeParticipantFromEvent(eventId: number, participantId: number): void 
    {
        const registrationManager = this.registrations.get(eventId);

        if (!registrationManager) 
        {
            console.error("Regisztrációs lista nem található.");
            return;
        }

        registrationManager.removeItem(participantId);
    }

    returnEvent(eventId: number): BaseEvent | null
 {
        const event = this.events.get(eventId);

        if (!isEvent(event)) {
            console.error("Rendezvény nem található.");
            return null;
        }

        return event!;
    }

    listEvents(): BaseEvent[] 
    {
        return Array.from(this.events.values());
    }

    listParticipantsForEvent(eventId: number): Participant[] 
    {
        const registrationManager = this.registrations.get(eventId);

        if (!registrationManager)
        {
            console.error("Regisztrációs lista nem található.");
            return [];
        }

        return registrationManager.listItems();
    }

    getEventsByCategory(category: EventCategory): BaseEvent[] 
    {
        return this.listEvents().filter(event => event.getCategory() === category);
    }

    getParticipantDetails(participantId: number): Participant | null 
    {
        const participant = this.participants.get(participantId);

        if (!isParticipant(participant)) 
        {
            console.error("Résztvevő nem található.");
            return null;
        }

        return participant!;
    }
}
