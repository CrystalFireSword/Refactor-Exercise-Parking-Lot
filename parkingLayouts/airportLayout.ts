import ParkingLayout from "./parkingLayout.js";
import { VehicleCategory } from "../vehicles/vehicleCategory.js";
import { VehicleManager } from "./vehicleLayoutManager.js";

class AirportLayout extends ParkingLayout {
    constructor() {
        super(
            {
                [VehicleCategory.TWO_WHEELER]: new VehicleManager(200),
                [VehicleCategory.FOUR_WHEELER]: new VehicleManager(500)
            }
        )
    }
}

export default AirportLayout