export interface ToothAnnotation {
	id: string;
	toothId: string;
    viewType: "top" | "face";
	text: string;
	position: [number, number, number]; 
	isVisible: boolean;
}