import { EventManager } from "../services/EventManager";
import { BirthdayEvent } from "../models/BirthdayEvent";

describe("EventManager", () => {

    test("Rendezvény hozzáadása és lekérdezése", () => {
        const manager = new EventManager();

        const event = new BirthdayEvent(
            1,
            "Teszt születésnap",
            "Budapest",
            new Date("2026-07-15"),
            "Ádám"
        );

        manager.addEvent(event);

        const result = manager.returnEvent(1);

        expect(result).not.toBeNull();
        expect(result?.getName()).toBe("Teszt születésnap");
    });
});