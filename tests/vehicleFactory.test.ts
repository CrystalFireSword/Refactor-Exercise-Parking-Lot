import VehicleFactory from "../vehicles/vehicleFactory.js";
import { VehicleType } from "../vehicles/vehicleType.js";

describe('testVehicleFactory', ()=>{
    const vehicleFactory = new VehicleFactory();
    it('should return a bus object with given vin', ()=>{
        const vehicle = vehicleFactory.createVehicle("V1", VehicleType.BUS)
        expect(vehicle.type).toBe(VehicleType.BUS)
        expect(vehicle.vin).toBe("V1")
    })
    it('should return a car object with given vin', ()=>{
        const vehicle = vehicleFactory.createVehicle("V1", VehicleType.CAR)
        expect(vehicle.type).toBe(VehicleType.CAR)
        expect(vehicle.vin).toBe("V1")
    })
    it('should return a truck object with given vin', ()=>{
        const vehicle = vehicleFactory.createVehicle("V1", VehicleType.TRUCK)
        expect(vehicle.type).toBe(VehicleType.TRUCK)
        expect(vehicle.vin).toBe("V1")
    })
    it('should return a motorcycle object with given vin', ()=>{
        const vehicle = vehicleFactory.createVehicle("V1", VehicleType.MOTORCYCLE)
        expect(vehicle.type).toBe(VehicleType.MOTORCYCLE)
        expect(vehicle.vin).toBe("V1")
    })
    it('should return a scooter object with given vin', ()=>{
        const vehicle = vehicleFactory.createVehicle("V1", VehicleType.SCOOTER)
        expect(vehicle.type).toBe(VehicleType.SCOOTER)
        expect(vehicle.vin).toBe("V1")
    })
    it('should return a suv object with given vin', ()=>{
        const vehicle = vehicleFactory.createVehicle("V1", VehicleType.SUV)
        expect(vehicle.type).toBe(VehicleType.SUV)
        expect(vehicle.vin).toBe("V1")
    })
})