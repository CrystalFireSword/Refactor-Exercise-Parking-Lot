import { IntervalType } from "./intervalTypeEnum.js"
export type FeeConditions = {
    interval: [number, number | null]
    fee : number 
    type: IntervalType
    additionalFee? : number
}