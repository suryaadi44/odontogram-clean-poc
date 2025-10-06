import { ToothAnnotation } from "./annotation";

export interface ToothGraphic {
	toothID: string;
	isVisible: boolean;
	isHideNumber: boolean;
	position: [number, number, number]; // FE only
	rotation: [number, number, number]; // FE only
	defaultColor: string;
	isImplant: boolean;
	isRCT: boolean;
	// isPontic: boolean;
	// isCrown: boolean;
	drawBigX: boolean; // for extraction
	colorX: string;
	colorRCT: string;
	surfaceColors: { [surface: string]: string };

	isPrimary: boolean; // true if the tooth is a primary (baby) tooth, for FE only
	isPrimaryCounterpartActive: boolean; // true if the primary tooth counterpart is active (visible), if active, show primary tooth number and offset position of primary tooth

	// Offset
	shiftM: number; // Mesial/Distal shift (positive = mesial, negative = distal)
	shiftO: number; // Occlusal/Vertical shift (positive = supereruption)
	shiftB: number; // Buccal/Lingual shift (positive = buccal, negative = lingual)

	// Rotation
	rotate: number; // Rotation about Y axis (positive = clockwise from occlusal view)
	tipM: number; // Mesial/Distal tip about Z axis (positive = mesial tip)
	tipB: number; // Buccal/Lingual tip about X axis (positive = buccal tip)
}

export interface ToothPosition {
	id: string;
	x: number;
	y: number;
	z: number;
}

export interface ToothChartData {
	teeth: ToothGraphic[];
	selectedTeeth: string[];
	selectedSurface: ToothSurface | null;
	backgroundColor: string;
	textColor: string;
	textHighlightColor: string;
	backHighlightColor: string;
	annotations: ToothAnnotation[];
}

export enum ToothSurface {
	Mesial = "M",
	Occlusal = "O",
	Distal = "D",
	Buccal = "B",
	Lingual = "L",
	Facial = "F",
	Incisal = "I",
	Vestibular = "V",
	Cementum = "CEMENTUM",
	Enamel = "ENAMEL",
}

export enum ChartTool {
	Pointer = "pointer",
	ColorChanger = "colorChanger",
	Annotation = "annotation",
}
