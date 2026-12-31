interface Posting {
  title: string
  remote: boolean
}

const postings: Posting[] = [
  { title: "Design Engineer", remote: false },
  { title: "Developer", remote: true },
  { title: "Analyst", remote: true },
]

const remoteCount = postings.filter((p) => p.remote).length
const titles = postings.map((p) => p.title)

console.log(remoteCount)
console.log(titles)
