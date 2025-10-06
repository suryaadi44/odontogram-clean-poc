import { ToothGraphic, ToothChartData, ToothSurface } from "../types/tooth";
import { ToothAnnotation } from "../types/annotation";
import { ToothPositionData } from "./toothPositions";
import { ToothUtils } from "../utils/toothUtils";
export class ToothChartDataManager {
	private static createDefaultTooth(toothId: string): ToothGraphic {
		const position = ToothPositionData.getPosition(toothId);
		const isPrimary = ToothUtils.isPrimary(toothId);

		return {
			toothID: toothId,
			isVisible: !isPrimary, // hide primary teeth by default
			position: [position.x, position.y, position.z],
			rotation: [0, 0, 0],
			defaultColor: "#FAFAF0",
			isImplant: false,
			isRCT: false,
			// isPontic: false,
			// isCrown: false,
			drawBigX: false,
			colorX: "#FF0000",
			colorRCT: "#FF0000",
			surfaceColors: {},
			isPrimary: isPrimary,
			isPrimaryCounterpartActive: false,
			shiftM: 0,
			shiftO: 0,
			shiftB: 0,
			rotate: 0,
			tipM: 0,
			tipB: 0,
		};
	}

	static createDefaultToothChart(): ToothChartData {
		const teeth: ToothGraphic[] = [];

		for (let i = 1; i <= 32; i++) {
			teeth.push(this.createDefaultTooth(i.toString()));
		}

		const primaryTeeth = ToothUtils.getAllPrimaryTeeth();

		primaryTeeth.forEach((toothId) => {
			teeth.push(this.createDefaultTooth(toothId));
		});

		return {
			teeth,
			selectedTeeth: [],
			selectedSurfaces: [],
			backgroundColor: "#969197",
			textColor: "#FFFFFF",
			textHighlightColor: "#FF0000",
			backHighlightColor: "#FFFFFF",
			annotations: [],
		};
	}

	static getToothModel(toothId: string): string {
		const toothModelMap: { [key: string]: string } = {
			"1": "tooth1.obj",
			"2": "tooth2.obj",
			"3": "tooth3.obj",
			"4": "tooth4.obj",
			"5": "tooth5.obj",
			"6": "tooth6.obj",
			"7": "tooth7.obj",
			"8": "tooth8.obj",
			"9": "tooth8.obj",
			"10": "tooth7.obj",
			"11": "tooth6.obj",
			"12": "tooth5.obj",
			"13": "tooth4.obj",
			"14": "tooth3.obj",
			"15": "tooth2.obj",
			"16": "tooth1.obj",
			"17": "tooth32.obj",
			"18": "tooth31.obj",
			"19": "tooth30.obj",
			"20": "tooth29.obj",
			"21": "tooth28.obj",
			"22": "tooth27.obj",
			"23": "tooth25.obj",
			"24": "tooth25.obj",
			"25": "tooth25.obj",
			"26": "tooth25.obj",
			"27": "tooth27.obj",
			"28": "tooth28.obj",
			"29": "tooth29.obj",
			"30": "tooth30.obj",
			"31": "tooth31.obj",
			"32": "tooth32.obj",
			A: "toothA.obj",
			B: "toothB.obj",
			C: "toothC.obj",
			D: "toothD.obj",
			E: "toothE.obj",
			F: "toothE.obj",
			G: "toothD.obj",
			H: "toothC.obj",
			I: "toothB.obj",
			J: "toothA.obj",
			K: "toothS.obj",
			L: "toothT.obj",
			M: "toothR.obj",
			N: "toothP.obj",
			O: "toothP.obj",
			P: "toothP.obj",
			Q: "toothP.obj",
			R: "toothR.obj",
			S: "toothS.obj",
			T: "toothT.obj",
		};

		return toothModelMap[toothId] || "tooth1.obj";
	}

	static setToothVisible(
		data: ToothChartData,
		toothId: string,
		visible: boolean
	): ToothChartData {
		const updatedTeeth = data.teeth.map((tooth) =>
			tooth.toothID === toothId ? { ...tooth, isVisible: visible } : tooth
		);

		return { ...data, teeth: updatedTeeth };
	}

	static setToothColor(
		data: ToothChartData,
		toothId: string,
		color: string
	): ToothChartData {
		const updatedTeeth = data.teeth.map((tooth) => {
			if (tooth.toothID === toothId) {
				return {
					...tooth,
					defaultColor: color,
					surfaceColors: {},
				};
			}
			return tooth;
		});

		return { ...data, teeth: updatedTeeth };
	}

	static setSurfaceColor(
		data: ToothChartData,
		toothId: string,
		surface: string,
		color: string
	): ToothChartData {
		const updatedTeeth = data.teeth.map((tooth) => {
			if (tooth.toothID === toothId) {
				return {
					...tooth,
					surfaceColors: { ...tooth.surfaceColors, [surface]: color },
				};
			}
			return tooth;
		});

		return { ...data, teeth: updatedTeeth };
	}

	static clearSurfaceColors(
		data: ToothChartData,
		toothId: string
	): ToothChartData {
		const updatedTeeth = data.teeth.map((tooth) => {
			if (tooth.toothID === toothId) {
				return {
					...tooth,
					surfaceColors: {},
				};
			}
			return tooth;
		});

		return { ...data, teeth: updatedTeeth };
	}

	static setToothSelected(
		data: ToothChartData,
		toothId: string,
		selected: boolean
	): ToothChartData {
		let updatedSelectedTeeth = [...data.selectedTeeth];

		if (selected && !updatedSelectedTeeth.includes(toothId)) {
			updatedSelectedTeeth.push(toothId);
		} else if (!selected && updatedSelectedTeeth.includes(toothId)) {
			updatedSelectedTeeth = updatedSelectedTeeth.filter(
				(id) => id !== toothId
			);
		}

		return { ...data, selectedTeeth: updatedSelectedTeeth };
	}

	static getTooth(
		data: ToothChartData,
		toothId: string
	): ToothGraphic | undefined {
		return data.teeth.find((tooth) => tooth.toothID === toothId);
	}

	static isToothSelected(data: ToothChartData, toothId: string): boolean {
		return data.selectedTeeth.includes(toothId);
	}

	static setToothImplant(
		data: ToothChartData,
		toothId: string,
		isImplant: boolean
	): ToothChartData {
		const updatedTeeth = data.teeth.map((tooth) =>
			tooth.toothID === toothId ? { ...tooth, isImplant } : tooth
		);

		return { ...data, teeth: updatedTeeth };
	}

	static setToothRCT(
		data: ToothChartData,
		toothId: string,
		isRCT: boolean,
		rctColor: string = "#FF0000"
	): ToothChartData {
		const updatedTeeth = data.teeth.map((tooth) => {
			if (tooth.toothID === toothId) {
				return {
					...tooth,
					isRCT,
					colorRCT: rctColor,
				};
			}
			return tooth;
		});

		return { ...data, teeth: updatedTeeth };
	}

	static setToothExtraction(
		data: ToothChartData,
		toothId: string,
		drawBigX: boolean,
		extractionColor: string = "#FF0000"
	): ToothChartData {
		const updatedTeeth = data.teeth.map((tooth) =>
			tooth.toothID === toothId
				? { ...tooth, drawBigX, colorX: extractionColor }
				: tooth
		);

		return { ...data, teeth: updatedTeeth };
	}

	static setToothShift(
		data: ToothChartData,
		toothId: string,
		shiftM: number,
		shiftO: number,
		shiftB: number
	): ToothChartData {
		const updatedTeeth = data.teeth.map((tooth) =>
			tooth.toothID === toothId
				? { ...tooth, shiftM, shiftO, shiftB }
				: tooth
		);

		return { ...data, teeth: updatedTeeth };
	}

	static setToothShiftM(
		data: ToothChartData,
		toothId: string,
		shiftM: number
	): ToothChartData {
		const updatedTeeth = data.teeth.map((tooth) =>
			tooth.toothID === toothId ? { ...tooth, shiftM } : tooth
		);

		return { ...data, teeth: updatedTeeth };
	}

	static setToothShiftO(
		data: ToothChartData,
		toothId: string,
		shiftO: number
	): ToothChartData {
		const updatedTeeth = data.teeth.map((tooth) =>
			tooth.toothID === toothId ? { ...tooth, shiftO } : tooth
		);

		return { ...data, teeth: updatedTeeth };
	}

	static setToothShiftB(
		data: ToothChartData,
		toothId: string,
		shiftB: number
	): ToothChartData {
		const updatedTeeth = data.teeth.map((tooth) =>
			tooth.toothID === toothId ? { ...tooth, shiftB } : tooth
		);

		return { ...data, teeth: updatedTeeth };
	}

	static setToothRotation(
		data: ToothChartData,
		toothId: string,
		rotate: number,
		tipM: number,
		tipB: number
	): ToothChartData {
		const updatedTeeth = data.teeth.map((tooth) =>
			tooth.toothID === toothId ? { ...tooth, rotate, tipM, tipB } : tooth
		);

		return { ...data, teeth: updatedTeeth };
	}

	static setToothRotate(
		data: ToothChartData,
		toothId: string,
		rotate: number
	): ToothChartData {
		const updatedTeeth = data.teeth.map((tooth) =>
			tooth.toothID === toothId ? { ...tooth, rotate } : tooth
		);

		return { ...data, teeth: updatedTeeth };
	}

	static setToothTipM(
		data: ToothChartData,
		toothId: string,
		tipM: number
	): ToothChartData {
		const updatedTeeth = data.teeth.map((tooth) =>
			tooth.toothID === toothId ? { ...tooth, tipM } : tooth
		);

		return { ...data, teeth: updatedTeeth };
	}

	static setToothTipB(
		data: ToothChartData,
		toothId: string,
		tipB: number
	): ToothChartData {
		const updatedTeeth = data.teeth.map((tooth) =>
			tooth.toothID === toothId ? { ...tooth, tipB } : tooth
		);

		return { ...data, teeth: updatedTeeth };
	}

	static resetToothMovement(
		data: ToothChartData,
		toothId: string
	): ToothChartData {
		const updatedTeeth = data.teeth.map((tooth) =>
			tooth.toothID === toothId
				? {
						...tooth,
						shiftM: 0,
						shiftO: 0,
						shiftB: 0,
						rotate: 0,
						tipM: 0,
						tipB: 0,
				  }
				: tooth
		);

		return { ...data, teeth: updatedTeeth };
	}

	static setPrimary(data: ToothChartData, toothId: string): ToothChartData {
		if (!ToothUtils.isPermanent(toothId)) {
			return data;
		}

		const primaryToothId = ToothUtils.permanentToPrimary(toothId);
		// if (!primaryToothId) {
		// 	return data;
		// }

		const updatedTeeth = data.teeth.map((tooth) => {
			if (tooth.toothID === toothId) {
				return {
					...tooth,
					isPrimaryCounterpartActive: true,
				};
			}
			if (primaryToothId && tooth.toothID === primaryToothId) {
				return {
					...tooth,
					isVisible: true,
				};
			}
			return tooth;
		});

		return { ...data, teeth: updatedTeeth };
	}

	static setPermanent(data: ToothChartData, toothId: string): ToothChartData {
		if (!ToothUtils.isPermanent(toothId)) {
			return data;
		}

		const primaryToothId = ToothUtils.permanentToPrimary(toothId);
		// if (!primaryToothId) {
		// 	return data;
		// }

		const updatedTeeth = data.teeth.map((tooth) => {
			if (tooth.toothID === toothId) {
				return {
					...tooth,
					isPrimaryCounterpartActive: false,
				};
			}
			if (primaryToothId && tooth.toothID === primaryToothId) {
				return {
					...tooth,
					isVisible: false,
				};
			}
			return tooth;
		});

		return { ...data, teeth: updatedTeeth };
	}

	static setAllToPrimary(data: ToothChartData): ToothChartData {
		return {
			...data,
			teeth: data.teeth.map((tooth) => {
				const updatedTooth = tooth;
				if (updatedTooth.isPrimary) {
					return {
						...updatedTooth,
						isVisible: true,
					};
				}
				return {
					...updatedTooth,
					isPrimaryCounterpartActive: true,
				};
			}),
		};
	}

	static setAllToPermanent(data: ToothChartData): ToothChartData {
		return {
			...data,
			teeth: data.teeth.map((tooth) => {
				const updatedTooth = tooth;

				if (updatedTooth.isPrimary) {
					return {
						...updatedTooth,
						isVisible: false,
					};
				}

				return {
					...updatedTooth,
					isPrimaryCounterpartActive: false,
				};
			}),
		};
	}

	static togglePrimaryForSelected(data: ToothChartData): ToothChartData {
		let updatedData = { ...data };

		data.selectedTeeth.forEach((toothId) => {
			if (ToothUtils.isPermanent(toothId)) {
				const tooth = this.getTooth(updatedData, toothId);
				if (tooth?.isPrimaryCounterpartActive) {
					updatedData = this.setPermanent(updatedData, toothId);
				} else {
					updatedData = this.setPrimary(updatedData, toothId);
				}
			}
		});

		return updatedData;
	}

    static togglePrimary(data: ToothChartData, toothId: string): ToothChartData {
		let updatedData = { ...data };

		if (ToothUtils.isPermanent(toothId)) {
			const tooth = this.getTooth(updatedData, toothId);
			if (tooth?.isPrimaryCounterpartActive) {
				updatedData = this.setPermanent(updatedData, toothId);
			} else {
				updatedData = this.setPrimary(updatedData, toothId);
			}
		}

		return updatedData;
	}

	static addAnnotation(
		data: ToothChartData,
		annotation: Omit<ToothAnnotation, "id" | "createdAt">
	): ToothChartData {
		const newAnnotation: ToothAnnotation = {
			...annotation,
			id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
			// createdAt: new Date(),
		};

		return {
			...data,
			annotations: [...data.annotations, newAnnotation],
		};
	}

	static removeAnnotation(
		data: ToothChartData,
		annotationId: string
	): ToothChartData {
		return {
			...data,
			annotations: data.annotations.filter((a) => a.id !== annotationId),
		};
	}

	static updateAnnotation(
		data: ToothChartData,
		annotationId: string,
		updates: Partial<ToothAnnotation>
	): ToothChartData {
		return {
			...data,
			annotations: data.annotations.map((annotation) =>
				annotation.id === annotationId
					? { ...annotation, ...updates }
					: annotation
			),
		};
	}

	static toggleAnnotationVisibility(
		data: ToothChartData,
		annotationId: string
	): ToothChartData {
		return {
			...data,
			annotations: data.annotations.map((annotation) =>
				annotation.id === annotationId
					? { ...annotation, isVisible: !annotation.isVisible }
					: annotation
			),
		};
	}

	static getAnnotationsForTooth(
		data: ToothChartData,
		toothId: string
	): ToothAnnotation[] {
		return data.annotations.filter(
			(annotation) => annotation.toothId === toothId
		);
	}

	static addSelectedSurface(
		data: ToothChartData,
		surface: ToothSurface
	): ToothChartData {
		const selectedSurfaces = [...data.selectedSurfaces];
		if (!selectedSurfaces.includes(surface)) {
			selectedSurfaces.push(surface);
		}
		return { ...data, selectedSurfaces };
	}

	static removeSelectedSurface(
		data: ToothChartData,
		surface: ToothSurface
	): ToothChartData {
		const selectedSurfaces = data.selectedSurfaces.filter(s => s !== surface);
		return { ...data, selectedSurfaces };
	}

	static toggleSelectedSurface(
		data: ToothChartData,
		surface: ToothSurface
	): ToothChartData {
		const isSelected = data.selectedSurfaces.includes(surface);
		return isSelected 
			? this.removeSelectedSurface(data, surface)
			: this.addSelectedSurface(data, surface);
	}

	static selectAllSurfaces(data: ToothChartData): ToothChartData {
		const allSurfaces = Object.values(ToothSurface) as ToothSurface[];
		return { ...data, selectedSurfaces: [...allSurfaces] };
	}

	static clearSelectedSurfaces(data: ToothChartData): ToothChartData {
		return { ...data, selectedSurfaces: [] };
	}

	static isSurfaceSelected(data: ToothChartData, surface: ToothSurface): boolean {
		return data.selectedSurfaces.includes(surface);
	}

	static getAllSurfaces(): ToothSurface[] {
		return Object.values(ToothSurface) as ToothSurface[];
	}
}
