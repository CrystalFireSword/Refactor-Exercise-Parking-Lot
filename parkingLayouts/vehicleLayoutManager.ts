import ParkingTicket from "../parkingTicket/parkingTicket.js";
import { ErrorEnums } from "../validation/errorEnums.js";
import Vehicle from "../vehicles/Vehicle.js";

export class VehicleManager {
    /*
        Vehicle Manager stores the layout of the parking lot, manages the available and taken slots
        for a given type of vehicle.
    */
    private available: number[]
    private parked: Record<string, Vehicle>
    constructor(maxVehicles: number) {
        this.parked = {}
        this.available = Array.from({ length: maxVehicles }, (val, ind) => maxVehicles - ind);
    }
    parkVehicle(vehicle: Vehicle) {
        try {
            const parkingSpot = this.getParkingSpot(vehicle)
            this.parked[vehicle.vin] = vehicle
            const parkingTicket = new ParkingTicket(new Date(), parkingSpot, vehicle)
            vehicle.setParkingTicket(parkingTicket)
            return parkingTicket.generateParkingTicket()
        }
        catch (e) {
            throw e
        }
    }

    unparkVehicle(vin: string) {
        try {
            const vehicle = this.getVehicle(vin)
            if (vehicle === -1) {
                throw new Error(ErrorEnums.VEHICLE_NOT_FOUND)
            }
            const parkingTicket = vehicle.getParkingTicket()
            // remove the vehicle from those parked
            delete this.parked[vehicle.vin]
            // add unparked slot to available slots
            this.available.push(parkingTicket["spotNumber"])
            const unparkTime = new Date()
            return { vehicle, unparkTime }
        } catch (error) {
            throw error
        }

    }
    private getVehicle(vin: string): Vehicle | -1 {
        if (vin in this.parked) {
            const vehicle = this.parked[vin]
            if (vehicle === undefined) {
                throw new Error(ErrorEnums.VEHICLE_NOT_FOUND)
            }
            return vehicle
        }
        else {
            return -1
        }
    }
    private getParkingSpot(vehicle: Vehicle): number {
        try {
            if (this.getVehicle(vehicle.vin) != -1) {
                throw new Error(ErrorEnums.DUPLICATE_VIN)
            }
            const parkingSpot = this.available.pop()
            if (parkingSpot === undefined) {
                throw new Error(ErrorEnums.NO_EMPTY_SLOTS)
            }
            return parkingSpot
        }
        catch (e) {
            throw e
        }
    }
}
