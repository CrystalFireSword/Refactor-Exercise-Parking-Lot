import Vehicle from "./Vehicle.js";
import { VehicleType } from "./vehicleType.js";

export default class VehicleFactory{
    createVehicle(vin: string, type:string){
        switch(type){
        case(VehicleType.BUS): return new Vehicle(vin, VehicleType.BUS);
        case(VehicleType.CAR): return new Vehicle(vin, VehicleType.CAR);
        case(VehicleType.TRUCK): return new Vehicle(vin, VehicleType.TRUCK);
        case(VehicleType.MOTORCYCLE): return new Vehicle(vin, VehicleType.MOTORCYCLE);
        case(VehicleType.SCOOTER): return new Vehicle(vin, VehicleType.SCOOTER);
        case(VehicleType.SUV): return new Vehicle(vin, VehicleType.SUV);
        default: throw "Vehicle type not found"
        }
    }
}