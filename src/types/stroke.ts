import { Vector3 } from "three";


export interface Stroke {
    id: string;
    points: Vector3[];
    color: string;
    width: number;
}
export interface Paint2DProps {
    isActive: boolean;
    isVisible: boolean;
    brushColor: string;
    brushSize: number;
    isErasing: boolean;
    onStrokesChange: (strokes: Stroke[]) => void;
    strokes: Stroke[];
}
