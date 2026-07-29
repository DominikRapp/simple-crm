export class User {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    birthDate: number;
    street: string;
    zipCode: number | null;
    city: string;

    constructor(obj?: Partial<User>) {
        this.id = obj?.id ?? '';
        this.firstName = obj?.firstName ?? '';
        this.lastName = obj?.lastName ?? '';
        this.email = obj?.email ?? '';
        this.birthDate = obj?.birthDate ?? 0;
        this.street = obj?.street ?? '';
        this.zipCode = obj?.zipCode ?? null;
        this.city = obj?.city ?? '';
    }
}