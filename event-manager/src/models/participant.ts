import { IParticipant } from "../interfaces/IParticipant";

export class Participant implements IParticipant {

    constructor(
        private readonly id: number,
        private name: string,
        private email: string
    ) {}

    getId(): number 
    {
        return this.id;
    }

    getName(): string 
    {
        return this.name;
    }

    getEmail(): string {
        return this.email;
    }

    setEmail(email: string): void 
    {
        this.email = email;
    }
}