import ParkingTicket from "../parkingTicket/parkingTicket.js";
import Vehicle from "../vehicles/Vehicle.js";
import { VehicleType } from "../vehicles/vehicleType.js";

describe("testParkingTicket", () => {
    it("should generate parking ticket", () => {
        const vehicle = new Vehicle("V1", VehicleType.CAR);
        const entryTime = new Date("2025-11-30T10:00:00.000Z");
        const spotNumber = 5;
        const ticket = new ParkingTicket(entryTime, spotNumber, vehicle);
        const output = ticket.generateParkingTicket();
        expect(output).toMatchSnapshot();
    });
});
