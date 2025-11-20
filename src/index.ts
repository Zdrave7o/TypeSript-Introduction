interface Candidate{
    name: string;
    age: number;
    github: string;
}

class Candidate implements Candidate{
    name: string;
    age: number;
    github: string;

    constructor(name: string, age: number, github: string) {
        this.name = name;
        this.age = age;
        this.github = github;
    }
}

const newCandidate = new Candidate("Zdravko Georgiev", 19, "https://github.com/Zdrave7o");

function greetInternship(candidate: Candidate, message: string){
    return `Hello, I'am ${candidate.name}, ${candidate.age} years old. ${message}`;
}

const greeting = greetInternship(newCandidate, "I would like to apply for this Internship/Training opportunity!");

console.log(greeting);
