"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Candidate {
    constructor(name, age, github) {
        this.name = name;
        this.age = age;
        this.github = github;
    }
}
const newCandidate = new Candidate("Zdravko Georgiev", 19, "https://github.com/Zdrave7o");
function greetInternship(candidate, message) {
    return `Hello, I'am ${candidate.name}, ${candidate.age} years old. ${message}`;
}
const greeting = greetInternship(newCandidate, "I would like to apply for this Internship/Training opportunity!");
console.log(greeting);
//# sourceMappingURL=index.js.map