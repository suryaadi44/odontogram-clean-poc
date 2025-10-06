export interface ToothAnnotation {
	id: string;
	toothId: string;
    viewType: "top" | "face";
	text: string;
	position: [number, number, number]; 
	isVisible: boolean;
    createdAt: Date;
}

export interface AnnotationState {
	annotations: ToothAnnotation[];
	selectedAnnotationId: string | null;
	isCreatingAnnotation: boolean;
	newAnnotationData: Partial<ToothAnnotation> | null;
}
