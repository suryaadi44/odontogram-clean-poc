export class ToothUtils {
	private static readonly primaryToPermanentMap: { [key: string]: string } = {
		// Maxillary primary teeth
		A: "4", // Upper right second premolar position
		B: "5", // Upper right first premolar position
		C: "6", // Upper right canine position
		D: "7", // Upper right lateral incisor position
		E: "8", // Upper right central incisor position
		F: "9", // Upper left central incisor position
		G: "10", // Upper left lateral incisor position
		H: "11", // Upper left canine position
		I: "12", // Upper left first premolar position
		J: "13", // Upper left second premolar position

		// Mandibular primary teeth
		K: "21", // Lower left first premolar position
		L: "20", // Lower left second premolar position
		M: "22", // Lower left canine position
		N: "23", // Lower left lateral incisor position
		O: "24", // Lower left central incisor position
		P: "25", // Lower right central incisor position
		Q: "26", // Lower right lateral incisor position
		R: "27", // Lower right canine position
		S: "28", // Lower right first premolar position
		T: "29", // Lower right second premolar position
	};

	private static readonly permanentToPrimaryMap: { [key: string]: string } = {
		// Maxillary permanent teeth that have primary counterparts
		"4": "A",
		"5": "B",
		"6": "C",
		"7": "D",
		"8": "E",
		"9": "F",
		"10": "G",
		"11": "H",
		"12": "I",
		"13": "J",

		// Mandibular permanent teeth that have primary counterparts
		"20": "L",
		"21": "K",
		"22": "M",
		"23": "N",
		"24": "O",
		"25": "P",
		"26": "Q",
		"27": "R",
		"28": "S",
		"29": "T",
	};

	static isPrimary(toothNum: string): boolean {
		if (!toothNum) return false;
		return /^[A-T]$/.test(toothNum);
	}

	static isPermanent(toothNum: string): boolean {
		if (!toothNum) return false;
		const num = parseInt(toothNum);
		return !isNaN(num) && num >= 1 && num <= 32;
	}

	static isMaxillary(toothNum: string): boolean {
		if (!toothNum) return false;

		const num = parseInt(toothNum);
		if (!isNaN(num)) {
			return num >= 1 && num <= 16;
		}

		return ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"].includes(
			toothNum
		);
	}

	static isMandibular(toothNum: string): boolean {
		if (!toothNum) return false;

		const num = parseInt(toothNum);
		if (!isNaN(num)) {
			return num >= 17 && num <= 32;
		}

		return ["K", "L", "M", "N", "O", "P", "Q", "R", "S", "T"].includes(
			toothNum
		);
	}

	static primaryToPermanent(toothNum: string): string {
		return this.primaryToPermanentMap[toothNum] || toothNum;
	}

	static permanentToPrimary(toothNum: string): string {
		return this.permanentToPrimaryMap[toothNum] || "";
	}

	static getTeethWithPrimaryCounterparts(): string[] {
		return Object.keys(this.permanentToPrimaryMap);
	}

	static getAllPrimaryTeeth(): string[] {
		return Object.keys(this.primaryToPermanentMap);
	}

	static hasPrimaryCounterpart(permanentTooth: string): boolean {
		return permanentTooth in this.permanentToPrimaryMap;
	}

	static isAnterior(toothNum: string): boolean {
		if (!toothNum) return false;

		const num = parseInt(toothNum);
		if (!isNaN(num)) {
			// Permanent anterior teeth: 6-11 (maxillary) and 22-27 (mandibular)
			return (num >= 6 && num <= 11) || (num >= 22 && num <= 27);
		}

		// Primary anterior teeth (incisors and canines)
		return ["C", "D", "E", "F", "M", "N", "O", "P", "Q", "R"].includes(
			toothNum
		);
	}

	static isPosterior(toothNum: string): boolean {
		if (!toothNum) return false;

		const num = parseInt(toothNum);
		if (!isNaN(num)) {
			// Permanent posterior teeth: 1-5, 12-16 (maxillary) and 17-21, 28-32 (mandibular)
			return (
				(num >= 1 && num <= 5) ||
				(num >= 12 && num <= 16) ||
				(num >= 17 && num <= 21) ||
				(num >= 28 && num <= 32)
			);
		}

		// Primary posterior teeth (molars and in some cases premolars)
		return ["A", "B", "G", "H", "I", "J", "K", "L", "S", "T"].includes(
			toothNum
		);
	}

	static isValidToothID(toothNum: string): boolean {
		return this.isPrimary(toothNum) || this.isPermanent(toothNum);
	}

	static getQuadrant(toothNum: string): string {
		if (!this.isValidToothID(toothNum)) return "";

		const num = parseInt(toothNum);
		if (!isNaN(num)) {
			if (num >= 1 && num <= 8) return "UR"; // Upper Right
			if (num >= 9 && num <= 16) return "UL"; // Upper Left
			if (num >= 17 && num <= 24) return "LL"; // Lower Left
			if (num >= 25 && num <= 32) return "LR"; // Lower Right
		}

		// Primary teeth quadrants
		if (["A", "B", "C", "D", "E"].includes(toothNum)) return "UR";
		if (["F", "G", "H", "I", "J"].includes(toothNum)) return "UL";
		if (["K", "L", "M", "N", "O"].includes(toothNum)) return "LL";
		if (["P", "Q", "R", "S", "T"].includes(toothNum)) return "LR";

		return "";
	}
}
