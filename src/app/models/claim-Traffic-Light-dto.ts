export class claimTrafficLightdto{
    id: number;
    color: string;
    legend: string;
    description: string;
    startDay: number;
    endDay: number;
    constructor(
        id: number = 0,
        color: string = '',
        legend: string = '',
        description: string = '',
        startDay: number = 0,
        endDay: number = 0
    ) {
        this.id = id;
        this.color = color;
        this.legend = legend;
        this.description = description;
        this.startDay = startDay;
        this.endDay = endDay;
    }
}