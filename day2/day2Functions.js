import fs from'fs';
import readLine from 'readline';

let path = ['r', 'o', 'y', 'g', 'b', 'v'];

export function day2(){
	console.log("Starting day 2");

	processLineByLine().then(temp => {
		console.log("Finished processing input line by line.");
	});
}

//Read File Line by Line
async function processLineByLine(){
	//const fileStream = fs.createReadStream('./day2/input_roygbv_test.txt');
	const fileStream = fs.createReadStream('./day2/input_roygbv.txt');

	const rl = readLine.createInterface({
		input: fileStream,
		crlfDelay: Infinity
	});

	for await(const line of rl){
		//console.log("");
		//console.log("line: " + line);
		traverseField(line);
	}
}

function traverseField(line) {
	let travelDistance = 0;
	let position = 0;

	for (const char of line){
		//console.log("");
		//console.log("char: " + char);

		for(let i = position + 1; i < path.length * 2; i++){
			travelDistance++;
			//console.log("travelDistance: " + travelDistance);
			position++;

			//console.log("position: " + position + " path.length: " + path.length);
			if(position == path.length){
				position = 0;
				i = 0;
			}

			//console.log("path[i]: " + path[i] + " char: " + char);
			//console.log("");
			if(path[i] == char){
				break;
			}

		}
	}

	console.log("FINAL travelDistance: " + travelDistance);
}