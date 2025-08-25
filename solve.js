const fs = require("fs");
function decodeFromBase(valueStr, base) {
    const digits = '0123456789abcdefghijklmnopqrstuvwxyz';
    let result = 0n;
    const baseBig = BigInt(base);
    
    for (let i = 0; i < valueStr.length; i++) {
        const char = valueStr[i].toLowerCase();
        const digitValue = BigInt(digits.indexOf(char));
        result = result * baseBig + digitValue;
    }
    return result;
}

const rawData = fs.readFileSync("testcase2.json", "utf8");
const data = JSON.parse(rawData);
const n = data.keys.n;
const k = data.keys.k;

let points = [];
for (let i = 1; i <= n; i++) {
    const key = i.toString();
    if (!data[key]) continue;
    
    const x = BigInt(i);
    const base = parseInt(data[key].base, 10);
    const valueStr = data[key].value;
    
    const y = decodeFromBase(valueStr, base);
    points.push([x, y]);
}
const pointsToUse = points; 

let c = 0n;

for (let i = 0; i < pointsToUse.length; i++) {
    const [xi, yi] = pointsToUse[i];
    let term = yi;
    let denominator = 1n;

    for (let j = 0; j < pointsToUse.length; j++) {
        if (i === j) continue;
        
        const [xj] = pointsToUse[j];
        term *= (0n - xj);       
        denominator *= (xi - xj); 
    }
    c += term / denominator;
}

console.log("Secret (c) =", c.toString());