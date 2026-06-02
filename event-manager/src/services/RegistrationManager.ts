import { Identifiable } from "../interfaces/Identifiable";

export class RegistrationManager<T extends Identifiable> {

    private items: Map<number, T> = new Map();

    addItem(item: T): void {
        this.items.set(item.getId(), item);
    }

    removeItem(id: number): void {
        this.items.delete(id);
    }

    listItems(): T[] {
        return Array.from(this.items.values());
    }

    getItem(id: number): T | null {
        const item = this.items.get(id);

        if (!item) {
            console.error("Elem nem található.");
            return null;
        }

        return item;
    }
}