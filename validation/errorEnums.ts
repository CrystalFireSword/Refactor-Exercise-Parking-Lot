export enum ErrorEnums{
    PARKING_TICKET_NOT_FOUND = "Vehicle does not have a parking ticket",
    VEHICLE_NOT_FOUND = "The user's vehicle was not found in the parking lot of the given type.",
    NO_EMPTY_SLOTS = "There are no slots available for parking the user's vehicle, please try again later.",
    VEHICLE_TYPE_NOT_FOUND = "The parking lot does not have a parking space for the user's vehicle type",
    INTERVAL_TYPE_NOT_FOUND = "The given interval type (hourly, daily...) for the vehicle's fare calculation was not found ",
    INVALID_TIME_ERROR = "Parking time interval should be >=0",
    DUPLICATE_VIN = "Cannot park vehicle as the vehicle is already parked. Please unpark the vehicle before parking again"    
}