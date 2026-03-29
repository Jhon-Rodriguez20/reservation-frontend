export enum ReservationStatus {
    ACTIVATE = 'ACTIVATE',
    CANCELED = 'CANCELED'
}

export interface Reservation {
    id: number;
    customerName: string;
    date: string;
    time: string;
    service: string;
    status: string;
}