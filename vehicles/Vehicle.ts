import ParkingTicket from "../parkingTicket/parkingTicket.js";
import { VehicleType } from "./vehicleType.js";
abstract class Vehicle{
    public vin:string;
    public parkingTickets:ParkingTicket[];
    public type:VehicleType;
    constructor(vin:string, type: VehicleType){
        this.vin = vin;
        this.parkingTickets = [];
        this.type = type;
    }
    getLatestParkingTicket():ParkingTicket{
        const lastEle = this.parkingTickets.at(-1)
        if (lastEle == undefined){
            throw "Parking ticket not found"
        }
        return lastEle;
    }
}

export default Vehicle;