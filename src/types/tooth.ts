import { ToothAnnotation } from './annotation';

export interface ToothGraphic {
	toothID: string;
	visible: boolean;
	hideNumber: boolean;
	position: [number, number, number];
	rotation: [number, number, number];
	color: string;
	isImplant: boolean;
	isRCT: boolean;
	isPontic: boolean;
	isCrown: boolean;
	drawBigX: boolean;
	colorX: string;
	colorRCT: string;
	surfaceColors: { [surface: string]: string };
	
	isPrimary: boolean; 
    isPrimaryCounterpartActive: boolean; 
	
	// Offset
	shiftM: number; // Mesial/Distal shift (positive = mesial, negative = distal)
	shiftO: number; // Occlusal/Vertical shift (positive = supereruption)
	shiftB: number; // Buccal/Lingual shift (positive = buccal, negative = lingual)
	
	// Rotation
	rotate: number;  // Rotation about Y axis (positive = clockwise from occlusal view)
	tipM: number;    // Mesial/Distal tip about Z axis (positive = mesial tip)
	tipB: number;    // Buccal/Lingual tip about X axis (positive = buccal tip)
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
