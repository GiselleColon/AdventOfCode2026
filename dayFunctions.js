import fs from'fs';
import readLine from 'readline';

export function day#(){
	console.log("Starting day #");

	processLineByLine().then(temp => {
		console.log("Finished processing input line by line.");
	});
}

//Read File Line by Line
async function processLineByLine(){
	//const fileStream = fs.createReadStream('./day#/input_test.txt');
	const fileStream = fs.createReadStream('./day#/input.txt');

	const rl = readLine.createInterface({
		input: fileStream,
		crlfDelay: Infinity
	});

	for await(const line of rl){
		console.log("");
		console.log("line: " + line);
	}
}