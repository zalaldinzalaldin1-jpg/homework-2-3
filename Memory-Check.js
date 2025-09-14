import os from 'os'; 
const args = process.argv.slice(2); 

if (args.length === 0) {
    console.log("No command provided");
} else if (args[0] === "check-memory") {
    const freeMemoryBytes = os.freemem();
    
    let format = 'MB';
    if (args[1]) {
        const inputFormat = args[1].toUpperCase();
        if (inputFormat === 'GB' || inputFormat === 'MB') {
            format = inputFormat;
        } else {
            console.log("Invalid format! Use 'MB' or 'GB'");
            process.exit(1);
        }
    }
    let freeMemory;
    if (format === 'MB') {
        freeMemory = freeMemoryBytes / (1024 * 1024);
    } else if (format === 'GB') {
        freeMemory = freeMemoryBytes / (1024 * 1024 * 1024);
    }
    console.log(`Free memory: ${freeMemory.toFixed(2)} ${format}`);
} else {
    console.log("Invalid command");
}
