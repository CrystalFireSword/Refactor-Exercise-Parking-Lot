import { VehicleType } from "../../vehicles/vehicleType.js"
import { VehicleCategory } from "../../vehicles/vehicleCategory.js"
import { IntervalType } from "../intervalTypeEnum.js"
import type { FeeConditions } from "../feeConditions.js"

export const stadiumCostMap: Partial<Record<VehicleCategory, FeeConditions[]>> =
{
    [VehicleCategory.TWO_WHEELER]: [
        { interval: [0, 4], fee: 30, type: IntervalType.FLAT },
        { interval: [4, 12], fee: 60, additionalFee: 30, type: IntervalType.FLAT },
        { interval: [12, null], fee: 100, additionalFee: 90, type: IntervalType.HOURLY }
    ],
    [VehicleCategory.FOUR_WHEELER]: [
        { interval: [0, 4], fee: 60, type: IntervalType.FLAT },
        { interval: [4, 12], fee: 120, additionalFee:60, type: IntervalType.FLAT },
        { interval: [12, null], fee: 200, additionalFee: 180, type: IntervalType.HOURLY }
    ]
}
