export function overflow(demand: number, capacity: number) : number{
    if(demand > capacity) return demand-capacity;
    return 0;
}
