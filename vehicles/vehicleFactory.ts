import Bus from "./Bus.js";
import Car from "./Car.js";
import Motorcycle from "./Motorcycle.js";
import Scooter from "./Scooter.js";
import SUV from "./SUV.js";
import Truck from "./Truck.js";
import { VehicleType } from "./vehicleType.js";

export default class VehicleFactory{
    createVehicle(vin: string, type:string){
        switch(type){
        case(VehicleType.BUS): return new Bus(vin);
        case(VehicleType.CAR): return new Car(vin);
        case(VehicleType.TRUCK): return new Truck(vin);
        case(VehicleType.MOTORCYCLE): return new Motorcycle(vin);
        case(VehicleType.SCOOTER): return new Scooter(vin);
        case(VehicleType.SUV): return new SUV(vin);
        default: throw "Vehicle type not found"
        }
    }
}