
export const VehicleType = {
    MOTORCYCLE : 'Motorcycle',
    SCOOTER : 'Scooter',
    CAR : 'Car',
    SUV : 'Suv',
    BUS : 'Bus',
    TRUCK : 'Truck',
} as const;

export type VehicleType = typeof VehicleType[keyof typeof VehicleType];