import { VehicleType } from "../vehicles/vehicleType.js";
import VehicleFactory from "../vehicles/vehicleFactory.js";
import Vehicle from "../vehicles/Vehicle.js";
import { ErrorEnums } from "../validation/errorEnums.js";
import { VehicleCategory } from "../vehicles/vehicleCategory.js";
import { VehicleManager } from "./vehicleLayoutManager.js";
import { typeToCategoryMap } from "../vehicles/typeToCategoryMap.js";

abstract class ParkingLayout {
    availabilityManager: Partial<Record<VehicleCategory, VehicleManager>>
    vehicleFactory: VehicleFactory;
    constructor(availabilityManager:Partial<Record<VehicleCategory, VehicleManager>>) {
        this.availabilityManager = availabilityManager        
        this.vehicleFactory = new VehicleFactory
    }

    parkVehicle(vin: string, type: string): string {
        try {
            const vehicle = this.vehicleFactory.createVehicle(vin, type);
            const vehicleManager = this.getVehicleManager(vehicle.type)
            return vehicleManager.parkVehicle(vehicle)
        }
        catch (error) {
            throw error
        }
    }

    unparkVehicle(vin: string, type: VehicleType){
        try {
            const vehicleManager = this.getVehicleManager(type);
            const {vehicle, unparkTime} = vehicleManager.unparkVehicle(vin)
            return {vehicle, unparkTime}
        }
        catch (e) {
            throw e;
        }
    }

    private getVehicleManager(vehicleType: VehicleType): VehicleManager {
        const vehicleCategory = typeToCategoryMap[vehicleType]
        const vehicleManager = this.availabilityManager[vehicleCategory]
        if (vehicleManager === undefined) {
            throw new Error(ErrorEnums.VEHICLE_TYPE_NOT_FOUND)
        }
        return vehicleManager
    }
}

export default ParkingLayout