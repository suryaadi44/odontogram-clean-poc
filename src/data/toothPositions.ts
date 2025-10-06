import { ToothPosition } from "../types/tooth";

export class ToothPositionData {
	private static defaultPositions: { [key: string]: ToothPosition } = {};
	private static defaultOrthographicXpos: { [key: number]: number } = {};

	static {
		this.initializePositions();
	}

	static getWidth(toothId: string): number {
		switch (toothId) {
			case "1":
			case "16":
				return 8.5;
			case "2":
			case "15":
				return 9.0;
			case "3":
			case "14":
				return 10.0;
			case "4":
			case "5":
			case "13":
			case "12":
				return 7.0;
			case "6":
			case "11":
				return 7.5;
			case "7":
			case "10":
				return 6.5;
			case "8":
			case "9":
				return 8.5;
			case "17":
			case "32":
				return 10.0;
			case "18":
			case "31":
				return 10.5;
			case "19":
			case "30":
				return 11.0;
			case "20":
			case "21":
			case "29":
			case "28":
				return 7.0;
			case "22":
			case "27":
				return 7.0;
			case "23":
			case "26":
				return 5.0;
			case "24":
			case "25":
				return 5.0;
			default:
				return 8.0;
		}
	}

	static getPrimaryOffsetX(toothId: string): number {
		if (!this.isValidToothID(toothId)) {
			return 0;
		}

		switch (toothId) {
			case "A": 
			case "J": 
				return -2.5;
			case "B": 
			case "I": 
				return -3.5;
			case "C":
			case "H": 
				return -2.8;
			case "D": 
			case "G": 
				return -1.8;
			case "E": 
			case "F": 
				return -0.7;
			case "L": 
			case "T": 
				return -0;
			case "K": 
			case "S":
				return -3.4;
			case "M": 
			case "R":
				return -2.6;
			case "N": 
			case "Q": 
				return -1.2;
			case "O": 
			case "P":
				return -0.4;
			default:
				return 0;
		}
	}

	private static calculateDefaultOrthographicXpos(): void {
		const spacing = 0;

		this.defaultOrthographicXpos[8] = -spacing / 2 - this.getWidth("8") / 2;
		this.defaultOrthographicXpos[7] =
			this.defaultOrthographicXpos[8] -
			spacing -
			this.getWidth("8") / 2 -
			this.getWidth("7") / 2;
		this.defaultOrthographicXpos[6] =
			this.defaultOrthographicXpos[7] -
			spacing -
			this.getWidth("7") / 2 -
			this.getWidth("6") / 2;
		this.defaultOrthographicXpos[5] =
			this.defaultOrthographicXpos[6] -
			spacing -
			this.getWidth("6") / 2 -
			this.getWidth("5") / 2;
		this.defaultOrthographicXpos[4] =
			this.defaultOrthographicXpos[5] -
			spacing -
			this.getWidth("5") / 2 -
			this.getWidth("4") / 2;
		this.defaultOrthographicXpos[3] =
			this.defaultOrthographicXpos[4] -
			spacing -
			this.getWidth("4") / 2 -
			this.getWidth("3") / 2;
		this.defaultOrthographicXpos[2] =
			this.defaultOrthographicXpos[3] -
			spacing -
			this.getWidth("3") / 2 -
			this.getWidth("2") / 2;
		this.defaultOrthographicXpos[1] =
			this.defaultOrthographicXpos[2] -
			spacing -
			this.getWidth("2") / 2 -
			this.getWidth("1") / 2;

		this.defaultOrthographicXpos[9] = -this.defaultOrthographicXpos[8];
		this.defaultOrthographicXpos[10] = -this.defaultOrthographicXpos[7];
		this.defaultOrthographicXpos[11] = -this.defaultOrthographicXpos[6];
		this.defaultOrthographicXpos[12] = -this.defaultOrthographicXpos[5];
		this.defaultOrthographicXpos[13] = -this.defaultOrthographicXpos[4];
		this.defaultOrthographicXpos[14] = -this.defaultOrthographicXpos[3];
		this.defaultOrthographicXpos[15] = -this.defaultOrthographicXpos[2];
		this.defaultOrthographicXpos[16] = -this.defaultOrthographicXpos[1];

		this.defaultOrthographicXpos[24] =
			spacing / 2 + this.getWidth("24") / 2;
		this.defaultOrthographicXpos[23] =
			this.defaultOrthographicXpos[24] +
			spacing +
			this.getWidth("24") / 2 +
			this.getWidth("23") / 2;
		this.defaultOrthographicXpos[22] =
			this.defaultOrthographicXpos[23] +
			spacing +
			this.getWidth("23") / 2 +
			this.getWidth("22") / 2;
		this.defaultOrthographicXpos[21] =
			this.defaultOrthographicXpos[22] +
			spacing +
			this.getWidth("22") / 2 +
			this.getWidth("21") / 2;
		this.defaultOrthographicXpos[20] =
			this.defaultOrthographicXpos[21] +
			spacing +
			this.getWidth("21") / 2 +
			this.getWidth("20") / 2;
		this.defaultOrthographicXpos[19] =
			this.defaultOrthographicXpos[20] +
			spacing +
			this.getWidth("20") / 2 +
			this.getWidth("19") / 2;
		this.defaultOrthographicXpos[18] =
			this.defaultOrthographicXpos[19] +
			spacing +
			this.getWidth("19") / 2 +
			this.getWidth("18") / 2;
		this.defaultOrthographicXpos[17] =
			this.defaultOrthographicXpos[18] +
			spacing +
			this.getWidth("18") / 2 +
			this.getWidth("17") / 2;

		this.defaultOrthographicXpos[25] = -this.defaultOrthographicXpos[24];
		this.defaultOrthographicXpos[26] = -this.defaultOrthographicXpos[23];
		this.defaultOrthographicXpos[27] = -this.defaultOrthographicXpos[22];
		this.defaultOrthographicXpos[28] = -this.defaultOrthographicXpos[21];
		this.defaultOrthographicXpos[29] = -this.defaultOrthographicXpos[20];
		this.defaultOrthographicXpos[30] = -this.defaultOrthographicXpos[19];
		this.defaultOrthographicXpos[31] = -this.defaultOrthographicXpos[18];
		this.defaultOrthographicXpos[32] = -this.defaultOrthographicXpos[17];
	}

	static getDefaultOrthographicXpos(toothNum: number): number {
		if (toothNum < 1 || toothNum > 32) {
			throw new Error(`Invalid tooth_num: ${toothNum}`);
		}
		return this.defaultOrthographicXpos[toothNum] || 0;
	}

	private static initializePositions() {
		this.calculateDefaultOrthographicXpos();

		for (let i = 1; i <= 32; i++) {
			const toothId = i.toString();
			const xPos = this.getDefaultOrthographicXpos(i);
			const isMaxillary = this.isMaxillary(toothId);

			this.defaultPositions[toothId] = {
				id: toothId,
				x: xPos,
				y: isMaxillary ? 0 : -40,
				z: 0,
			};
		}

		const primaryTeeth: { [key: string]: string } = {
			// Maxillary primary teeth
			A: "4", // Upper right second premolar
			B: "5", // Upper right first premolar
			C: "6", // Upper right canine
			D: "7", // Upper right lateral incisor
			E: "8", // Upper right central incisor
			F: "9", // Upper left central incisor
			G: "10", // Upper left lateral incisor
			H: "11", // Upper left canine
			I: "12", // Upper left first premolar
			J: "13", // Upper left second premolar
			// Mandibular primary teeth
			K: "21", // Lower left first premolar
			L: "20", // Lower left second premolar
			M: "22", // Lower left canine
			N: "23", // Lower left lateral incisor
			O: "24", // Lower left central incisor
			P: "25", // Lower right central incisor
			Q: "26", // Lower right lateral incisor
			R: "27", // Lower right canine
			S: "28", // Lower right first premolar
			T: "29", // Lower right second premolar
		};

		Object.entries(primaryTeeth).forEach(([primary, permanent]) => {
			const permPos = this.defaultPositions[permanent];
			if (permPos) {
				this.defaultPositions[primary] = {
					id: primary,
					x:
						permPos.x +
						(this.isRight(primary)
							? -this.getPrimaryOffsetX(primary)
							: this.getPrimaryOffsetX(primary)),
					y: permPos.y + (this.isMaxillary(permanent) ? 15 : -15),
					z: permPos.z,
				};
			}
		});
	}

	static getPosition(toothId: string): ToothPosition {
		return (
			this.defaultPositions[toothId] || { id: toothId, x: 0, y: 0, z: 0 }
		);
	}

	static getAllPositions(): { [key: string]: ToothPosition } {
		return { ...this.defaultPositions };
	}

	static isValidToothID(toothId: string): boolean {
		const validPermanent = Array.from({ length: 32 }, (_, i) =>
			(i + 1).toString()
		);
		const validPrimary = [
			"A",
			"B",
			"C",
			"D",
			"E",
			"F",
			"G",
			"H",
			"I",
			"J",
			"K",
			"L",
			"M",
			"N",
			"O",
			"P",
			"Q",
			"R",
			"S",
			"T",
		];
		return (
			validPermanent.includes(toothId) || validPrimary.includes(toothId)
		);
	}

	static isMaxillary(toothId: string): boolean {
		if (!this.isValidToothID(toothId)) {
			return false;
		}

		const num = parseInt(toothId);
		if (!isNaN(num)) {
			return num >= 1 && num <= 16;
		}

		return ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"].includes(
			toothId
		);
	}

	static isMandibular(toothId: string): boolean {
		return this.isValidToothID(toothId) && !this.isMaxillary(toothId);
	}

	static isRight(toothId: string): boolean {
		if (!this.isValidToothID(toothId)) {
			return false;
		}
		const num = parseInt(toothId);
		if (!isNaN(num)) {
			return (num >= 1 && num <= 8) || (num >= 25 && num <= 32);
		}
		return ["A", "B", "C", "D", "E", "P", "Q", "R", "S", "T"].includes(
			toothId
		);
	}
}
