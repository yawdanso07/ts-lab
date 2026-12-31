interface job {
    title: string
    openings?: number
    remote: boolean
}

const job1: job = {title: "Design Engineer", openings: 2, remote: true}
const job2: job = {title: "Developer", openings: 3, remote: false}
const job3: job = {title: "Analyst", remote:true}

function describe(j: job): string {
  if (j.openings === undefined) {
    return `${j.title}, openings: not listed`
  } else {
    return `${j.title}, openings: ${j.openings}`
  }
  
}

console.log(describe(job1));
console.log(describe(job2));
console.log(describe(job3));