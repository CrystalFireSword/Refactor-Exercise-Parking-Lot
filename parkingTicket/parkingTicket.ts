import Vehicle from "../vehicles/Vehicle.js";
class ParkingTicket{
    private entryTime: Date;
    private spotNumber: number;
    private vehicle: Vehicle;
    constructor(entryTime: Date, spotNumber:number, vehicle:Vehicle){
        this.entryTime = entryTime;
        this.spotNumber = spotNumber;
        this.vehicle = vehicle;
    }
    generateParkingTicket(){
        return `
        PARKING TICKET:
        Entry Time : ${this.entryTime}
        VIN: ${this.vehicle["vin"]}
        Spot Number: ${this.spotNumber}
        `
    }
}

export default ParkingTicket;