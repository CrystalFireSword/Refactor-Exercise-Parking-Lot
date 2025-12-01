import { VehicleCategory } from "../../vehicles/vehicleCategory.js"
import { IntervalType } from "../intervalTypeEnum.js"
import type { FeeConditions } from "../feeConditions.js"

export const airportCostMap: Partial<Record<VehicleCategory, FeeConditions[]>> =
{
    [VehicleCategory.TWO_WHEELER]: [
        { interval: [0, 1], fee: 0, type: IntervalType.FLAT },
        { interval: [1, 8], fee: 40, type: IntervalType.FLAT },
        { interval: [8, 24], fee: 60, type: IntervalType.FLAT },
        { interval: [24, null], fee: 80, type: IntervalType.DAILY }
    ],
    [VehicleCategory.FOUR_WHEELER]: [
        { interval: [0, 12], fee: 60, type: IntervalType.FLAT },
        { interval: [12, 24], fee: 80, type: IntervalType.FLAT },
        { interval: [24, null], fee: 100, type: IntervalType.DAILY }
    ]
}

