import { BaseEvent } from "../models/BaseEvent";
import { Participant } from "../models/participant";

export function isEvent(event: BaseEvent | null | undefined): event is BaseEvent 
{
    return event !== null && event !== undefined;
}

export function isParticipant(participant: Participant | null | undefined): participant is Participant
{
    return participant !== null && participant !== undefined;
}