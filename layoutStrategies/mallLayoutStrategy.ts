import { VehicleType } from "../vehicles/vehicleType.js";
import type LayoutStrategy from "./layoutStrategy.js";
import VehicleFactory from "../vehicles/vehicleFactory.js";
import Vehicle from "../vehicles/Vehicle.js";
import ParkingTicket from "../parkingTicket/parkingTicket.js";
type VehicleNum = 0 | Vehicle;
export default class MallLayoutStrategy implements LayoutStrategy {
    availabilityMap: Record<VehicleType, VehicleNum[]>
    vehicleFactory: VehicleFactory;
    constructor() {
        const motorcycleScooterTotal: VehicleNum[] = new Array(100).fill(0);
        const carSUVTotal: VehicleNum[] = new Array(80).fill(0);
        const busTruckTotal: VehicleNum[] = new Array(40).fill(0);
        this.availabilityMap = {
            [VehicleType.BUS]: busTruckTotal,
            [VehicleType.TRUCK]: busTruckTotal,
            [VehicleType.CAR]: carSUVTotal,
            [VehicleType.SUV]: carSUVTotal,
            [VehicleType.MOTORCYCLE]: motorcycleScooterTotal,
            [VehicleType.SCOOTER]: motorcycleScooterTotal
        }
        this.vehicleFactory = new VehicleFactory();
    }
    parkVehicle(vin: string, type: string): string {
        const vehicle = this.vehicleFactory.createVehicle(vin, type);
        const spot = this.checkAvailability(vehicle.type)
        if (spot >= 0) {
            this.addParkingTicketToVehicle(spot, vehicle);
            return (vehicle.parkingTickets.at(-1)?.generateParkingTicket() || "ERROR IN PARKING VEHICLE");
            // later throw error here instead of dual or based return
        }
        else {
            throw "SLOT NOT AVAILABLE"
        }
    }
    unparkVehicle(vin: string, type: VehicleType) {
        const { vehicle, spot } = this.getVehicle(vin, type);
        this.availabilityMap[type][spot] = 0;
        const unparkTime = new Date();
        return { vehicle, unparkTime }
    }
    private checkAvailability(type: VehicleType) {
        const spot = this.availabilityMap[type].indexOf(0);
        return spot;
    }
    private addParkingTicketToVehicle(spot: number, vehicle: Vehicle) {
        this.availabilityMap[vehicle.type][spot] = vehicle;
        vehicle.parkingTickets.push(new ParkingTicket(new Date, spot, vehicle));
    }
    private getVehicle(vin: string, type: VehicleType){
        const vehicleParkingArray = this.availabilityMap[type]
        for (let spot = 0; spot < vehicleParkingArray.length; spot++) {
            const vehicle: VehicleNum = vehicleParkingArray[spot] || 0;
            if (vehicle != 0 && vehicle.vin == vin) {
                return { vehicle, spot };
            }
        }
        throw "Vehicle not parked"
    }
}