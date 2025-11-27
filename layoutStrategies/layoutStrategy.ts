import type VehicleFactory from "../vehicles/vehicleFactory.js";

export default interface LayoutStrategy{
    availabilityMap:{};
    vehicleFactory: VehicleFactory;
    parkVehicle(vin:string, type:string):string
    unparkVehicle(vin:string, type:string):any
}