import fs from'fs';
import readLine from 'readline';

export function day2(){
	console.log("Starting day 2");

	processLineByLine().then(temp => {
		console.log("Finished processing input line by line.");
	});
}

//Read File Line by Line
async function processLineByLine(){
	const fileStream = fs.createReadStream('./day2/input_test.txt');
	//const fileStream = fs.createReadStream('./day2/input.txt');

	const rl = readLine.createInterface({
		input: fileStream,
		crlfDelay: Infinity
	});

	for await(const line of rl){
		console.log("");
		console.log("line: " + line);
	}
}