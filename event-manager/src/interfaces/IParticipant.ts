import { Identifiable } from "./Identifiable";

export interface IParticipant extends Identifiable {
    getName(): string;
    getEmail(): string;
    setEmail(email: string): void;
}