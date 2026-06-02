import { EventManager } from "./services/EventManager";
import { BirthdayEvent } from "./models/BirthdayEvent";
import { ConcertEvent } from "./models/ConcertEvent";
import { FestivalEvent } from "./models/FestivalEvent";
import { Participant } from "./models/participant";
import { EventCategory } from "./enums/EventCategory";

const manager = new EventManager();

const birthday = new BirthdayEvent(
    1,
    "Ádám születésnapja",
    "Budapest",
    new Date("2026-01-01"),
    "Ádám"
);

const concert = new ConcertEvent(
    2,
    "Nyári Rock Koncert",
    "Szeged",
    new Date("2026-08-10"),
    "Metallica"
);

const festival = new FestivalEvent(
    3,
    "Balatoni Fesztivál",
    "Balatonfüred",
    new Date("2026-08-20"),
    4
);

const participant1 = new Participant(
    1,
    "Kiss Péter",
    "peter@gmail.com"
);

const participant2 = new Participant(
    2,
    "Nagy Anna",
    "anna@gmail.com"
);

manager.addEvent(birthday);
manager.addEvent(concert);
manager.addEvent(festival);

manager.addParticipant(participant1);
manager.addParticipant(participant2);

manager.registerParticipant(1, 1);
manager.registerParticipant(1, 2);

console.log("\nÖsszes rendezvény:");
manager.listEvents().forEach(event =>
    console.log(`- ${event.getName()} | ${event.getLocation()} | ${event.getCategory()} | ${event.getDescription()}`));

console.log("\nEgy rendezvény lekérdezése ID alapján:");
const selectedEvent = manager.returnEvent(1);

if (selectedEvent) 
{
    console.log(`${selectedEvent.getName()} - ${selectedEvent.getDescription()}`);
}

console.log("\nSzületésnapi rendezvények:");
manager.getEventsByCategory(EventCategory.BIRTHDAY).forEach(event => console.log(`- ${event.getName()}`));

console.log("\nRésztvevők az 1-es rendezvényen:");
manager.listParticipantsForEvent(1).forEach(participant =>
    console.log(`- ${participant.getName()} | ${participant.getEmail()}`));

manager.updateEvent(1, "Ádám 19. születésnapja", "Debrecen", new Date("2026-07-16"));

console.log("\nMódosítás után:");
const updatedEvent = manager.returnEvent(1);

if (updatedEvent) 
{
    console.log(`${updatedEvent.getName()} | ${updatedEvent.getLocation()}`);
}

manager.removeParticipantFromEvent(1, 2);

console.log("\nRésztvevők eltávolítás után:");
manager.listParticipantsForEvent(1).forEach(participant => console.log(`- ${participant.getName()}`));

manager.removeEvent(2);

console.log("\nTörlés után az összes rendezvény:");
manager.listEvents().forEach(event => console.log(`- ${event.getName()}`));

console.log("\nRésztvevő adatai ID alapján:");
const participantDetails = manager.getParticipantDetails(1);

if (participantDetails) 
{
    console.log(`Név: ${participantDetails.getName()}, email: ${participantDetails.getEmail()}`);
}