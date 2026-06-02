export function Log(
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor
) {
    const originalMethod = descriptor.value;

    descriptor.value = function (...args: any[]) {
        console.log(`[LOG] ${propertyKey} meghívva`, args);

        return originalMethod.apply(this, args);
    };

    return descriptor;
}
