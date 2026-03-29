const fs = require("fs");

// Create welcome.txt with content
fs.writeFileSync("welcome.txt", "Hello Node");

// Read and console.log data from welcome.txt
const data = fs.readFileSync("welcome.txt", "utf8");
console.log(data);
