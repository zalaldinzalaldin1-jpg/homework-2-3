import { plus } from "./Process-1.js";
import { minus } from "./Process-2.js";
import { multiplication } from "./Process-3.js";
import { divisions } from "./Process-4.js";

const functionName = process.argv[2];

const valueA = process.argv[3];
const valueB = process.argv[4];

if (functionName == "plus") {
    const result = plus(Number(valueA), Number(valueB));
    console.log(result);
}
if (functionName == "minus") {
    const result = minus(Number(valueA), Number(valueB));
    console.log(result);
}
if (functionName == "multiplication") {
    const result = multiplication(Number(valueA), Number(valueB));
    console.log(result);
}
if (functionName == "divisions") {
    const result = divisions(Number(valueA), Number(valueB));
    console.log(result);
}