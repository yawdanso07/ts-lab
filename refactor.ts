const digits: number[] = [4,8,15,16];

function countOver(values: number[], limit: number): number {
    let count = 0;
    for (const n of values) {
        if (n > limit){
            count = count + 1;
        }
    
    }
    return count;

}

console.log(countOver(digits, 10));