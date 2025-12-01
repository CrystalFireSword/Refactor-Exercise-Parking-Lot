import ParkingTicket from "../parkingTicket/parkingTicket.js";
import type BillingStrategy from "../billingStrategies/billingStrategy.js";
import Vehicle from "../vehicles/Vehicle.js";
class Bill {
    private parkingTicket: ParkingTicket;
    private exitTime: Date;
    private totalTime: number;
    private seconds: number;
    private minutes: number;
    private hours: number;
    private fees: number;
    constructor(vehicle: Vehicle, exitTime: Date, billingStrategy: BillingStrategy) {
        this.parkingTicket = vehicle.getParkingTicket();
        this.exitTime = exitTime;
        const { totalTime, seconds, minutes, hours } = this.getTotalTime(this.parkingTicket["entryTime"], this.exitTime)
        this.totalTime = totalTime;
        this.seconds = seconds
        this.minutes = minutes
        this.hours = hours
        this.fees = billingStrategy.calculateFee(this.totalTime / 3600000, vehicle); // passing the time in hours
    }
    generateBill() {
        return `
        PARKING CHARGE BILL:
        Entry Time : ${this.parkingTicket["entryTime"]}
        VIN: ${this.parkingTicket["vehicle"]["vin"]}
        Total Time: ${this.hours}:${this.minutes}:${this.seconds}
        Fees: ${this.fees}        
        `
    }
    private getTotalTime(entryTime: Date, exitTime: Date) {
        const totalTime: number = (exitTime.getTime() - entryTime.getTime()) || 0;
        const seconds: number = Math.floor((totalTime / 1000) % 60);
        const minutes: number = Math.floor((totalTime / (1000 * 60)) % 60);
        const hours: number = Math.floor(totalTime / (1000 * 60 * 60));
        return { totalTime, seconds, minutes, hours }
    }
}

export default Bill