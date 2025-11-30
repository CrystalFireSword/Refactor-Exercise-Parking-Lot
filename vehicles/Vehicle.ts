import ParkingTicket from "../parkingTicket/parkingTicket.js";
import { VehicleType } from "./vehicleType.js";
import { ErrorEnums } from "../validation/errorEnums.js";

class Vehicle{
    public vin:string;
    private parkingTicket:ParkingTicket|null;
    public type:VehicleType;
    constructor(vin:string, type: VehicleType){
        this.vin = vin;
        this.parkingTicket = null;
        this.type = type;
    }
    getParkingTicket():ParkingTicket{
        if (this.parkingTicket === null){
            throw new Error(ErrorEnums.PARKING_TICKET_NOT_FOUND);
        }
        return this.parkingTicket;
    }
    setParkingTicket(parkingTicket:ParkingTicket){
        this.parkingTicket = parkingTicket;
    }
}

export default Vehicle;