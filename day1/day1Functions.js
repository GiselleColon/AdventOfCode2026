import fs from'fs';
import readLine from 'readline';

let idList = [];

export function day1(){
	console.log("Starting day 1");

	processLineByLine().then(temp => {
		console.log("Finished processing input line by line.");

		let mostID = [];
		mostID = findThreeMostCommonIDs(idList);
		console.log("The top 3 ids are: " + mostID);

		let multiplyID = mostID[0] * mostID[1];
		for(let i = 2; i < mostID.length; i++){
			multiplyID = multiplyID * mostID[i];
		}

		console.log("Those multiplied together are: " + multiplyID);
	});
}

//Read File Line by Line
async function processLineByLine(){
	//const fileStream = fs.createReadStream('./day1/input_id_test.txt');
	const fileStream = fs.createReadStream('./day1/input_id.txt');

	const rl = readLine.createInterface({
		input: fileStream,
		crlfDelay: Infinity
	});

	for await(const line of rl){
		//console.log("");
		//console.log("ID: " + line);
		idList.push(line);
	}
}

function findThreeMostCommonIDs(id) {
	const idsMap = new Map();

	for(const item of id){
		//Gets item from map and adds 1 to that or sets to 0 if undefined
		idsMap.set(item, (idsMap.get(item) || 0) + 1);
	}

	//Convert map into array in order to sort this creates an array that looks like [78, 1] 
		//where the ID 78 is only listed twice in the list
	return [...idsMap.entries()]
		//If b is is greater than a, move before a
		.sort((a, b) => b[1] - a[1])
		//Get the first 3 sorted items
		.slice(0, 3)
		//Return the ID
		.map(([item]) => item);
}