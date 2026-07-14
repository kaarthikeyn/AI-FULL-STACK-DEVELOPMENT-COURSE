import fs from "fs";
const data = fs.readFileSync("input.txt", "utf8");    // Read the input file - utf8 rezd the file as text
const names = data.split("\n");  //
names.sort();
fs.writeFileSync("output.txt", names.join("\n"));
console.log("Sorting Completed!");