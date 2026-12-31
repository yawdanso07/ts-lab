function grade(score: number): string {
    if (score>=90) {
        return "Final Grade: A";
    }
    else if(score>=80){
        return "Final Grade: B";
    }
    else {
        return "Final Grade: C";
    }
}

const results = grade(85);
console.log(results);