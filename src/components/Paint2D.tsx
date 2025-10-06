import React, { useRef, useState, useCallback } from "react";
import { ThreeEvent } from "@react-three/fiber";
import {
	Vector3,
	BufferGeometry,
	BufferAttribute,
	Mesh,
	CatmullRomCurve3,
	TubeGeometry,
} from "three";
import * as THREE from "three";
import { Stroke, Paint2DProps } from "../types/stroke";

const raycastingLayerZ = 20;

const PaintLayer: React.FC<{
	strokes: Stroke[];
	onAddStroke: (stroke: Stroke) => void;
	onRemoveStroke: (strokeId: string) => void;
	brushColor: string;
	brushSize: number;
	isErasing: boolean;
	isActive: boolean;
}> = ({
	strokes,
	onAddStroke,
	onRemoveStroke,
	brushColor,
	brushSize,
	isErasing,
	isActive,
}) => {
	const [isDrawing, setIsDrawing] = useState(false);
	const [currentStroke, setCurrentStroke] = useState<Stroke | null>(null);
	const planeRef = useRef<Mesh>(null);

	const getWorldPosition = useCallback((event: ThreeEvent<PointerEvent>) => {
		return event.point ? event.point.clone() : null;
	}, []);

	const handlePointerDown = useCallback(
		(event: ThreeEvent<PointerEvent>) => {
			if (!isActive) return;

			event.stopPropagation();
			const worldPos = getWorldPosition(event);
			if (!worldPos) return;

			if (isErasing) {
				const strokeToErase = strokes.find((stroke) => {
					return stroke.points.some(
						(point) =>
							point.distanceTo(worldPos) <
							Math.max(brushSize * 2, 3)
					);
				});
				if (strokeToErase) {
					onRemoveStroke(strokeToErase.id);
				}
			} else {
				// Start new stroke
				const newStroke: Stroke = {
					id: `stroke_${Date.now()}_${Math.random()}`,
					points: [worldPos],
					color: brushColor,
					width: brushSize,
				};
				setCurrentStroke(newStroke);
				setIsDrawing(true);
			}
		},
		[
			isActive,
			isErasing,
			brushColor,
			brushSize,
			getWorldPosition,
			strokes,
			onRemoveStroke,
		]
	);

	const handlePointerMove = useCallback(
		(event: ThreeEvent<PointerEvent>) => {
			if (!isActive || !isDrawing || isErasing || !currentStroke) return;

			const worldPos = getWorldPosition(event);
			if (!worldPos) return;

			const lastPoint =
				currentStroke.points[currentStroke.points.length - 1];
			const minDistance = Math.max(brushSize * 0.3, 0.5);

			if (lastPoint.distanceTo(worldPos) > minDistance) {
				setCurrentStroke((prev) =>
					prev
						? {
								...prev,
								points: [...prev.points, worldPos],
						  }
						: null
				);
			}
		},
		[
			isActive,
			isDrawing,
			isErasing,
			currentStroke,
			getWorldPosition,
			brushSize,
		]
	);

	const handlePointerUp = useCallback(() => {
		if (!isActive || isErasing) return;

		if (isDrawing && currentStroke && currentStroke.points.length > 0) {
			onAddStroke(currentStroke);
		}
		setIsDrawing(false);
		setCurrentStroke(null);
	}, [isActive, isErasing, isDrawing, currentStroke, onAddStroke]);

	const createStrokeGeometry = useCallback(
		(points: Vector3[], width: number) => {
			if (points.length === 0) return null;

			if (points.length === 1) {
				const geometry = new THREE.SphereGeometry(width / 2, 8, 6);
				return { geometry, isSphere: true };
			}

			if (points.length === 2) {
				const start = points[0];
				const end = points[1];
				const length = start.distanceTo(end);
				const geometry = new THREE.CylinderGeometry(
					width / 2,
					width / 2,
					length,
					8
				);

				const center = new Vector3()
					.addVectors(start, end)
					.multiplyScalar(0.5);

				return {
					geometry,
					isCylinder: true,
					position: center,
					lookAt: end,
				};
			}

			try {
				const curve = new CatmullRomCurve3(points);
				const tubeSegments = Math.max(points.length * 2, 20);
				const geometry = new TubeGeometry(
					curve,
					tubeSegments,
					width / 2,
					8,
					false
				);
				return { geometry, isTube: true };
			} catch (error) {
				console.warn(
					"Failed to create tube geometry, falling back to line:",
					error
				);

				const geometry = new BufferGeometry();
				const positions = new Float32Array(points.length * 3);

				points.forEach((point, index) => {
					positions[index * 3] = point.x;
					positions[index * 3 + 1] = point.y;
					positions[index * 3 + 2] = point.z + 0.1;
				});

				geometry.setAttribute(
					"position",
					new BufferAttribute(positions, 3)
				);
				return { geometry, isLine: true };
			}
		},
		[]
	);

	const renderStroke = useCallback(
		(stroke: Stroke, key: string) => {
			const strokeGeom = createStrokeGeometry(
				stroke.points,
				stroke.width
			);
			if (!strokeGeom) return null;

			if (strokeGeom.isSphere) {
				return (
					<mesh
						key={key}
						position={stroke.points[0]}
						geometry={strokeGeom.geometry}
					>
						<meshBasicMaterial color={stroke.color} />
					</mesh>
				);
			}

			if (strokeGeom.isCylinder) {
				return (
					<mesh
						key={key}
						position={strokeGeom.position}
						geometry={strokeGeom.geometry}
						onAfterRender={(
							_renderer,
							_scene,
							_camera,
							_geometry,
							_material,
							group
						) => {
							if (strokeGeom.lookAt) {
								group.lookAt(strokeGeom.lookAt);
								group.rotateX(Math.PI / 2);
							}
						}}
					>
						<meshBasicMaterial color={stroke.color} />
					</mesh>
				);
			}

			if (strokeGeom.isTube) {
				return (
					<mesh key={key} geometry={strokeGeom.geometry}>
						<meshBasicMaterial color={stroke.color} />
					</mesh>
				);
			}

			if (strokeGeom.isLine) {
				return (
					<primitive
						key={key}
						object={
							new THREE.Line(
								strokeGeom.geometry,
								new THREE.LineBasicMaterial({
									color: stroke.color,
									linewidth: Math.max(stroke.width, 1),
								})
							)
						}
					/>
				);
			}

			return null;
		},
		[createStrokeGeometry]
	);

	return (
		<group>
			{isActive && (
				<mesh
					ref={planeRef}
					position={[0, 0, raycastingLayerZ]}
					onPointerDown={handlePointerDown}
					onPointerMove={handlePointerMove}
					onPointerUp={handlePointerUp}
					onPointerLeave={handlePointerUp}
					visible={false}
				>
                    {/* 2D raycaster for paint */}
					<planeGeometry args={[400, 300]} />
					<meshBasicMaterial transparent opacity={0} />
				</mesh>
			)}

			{strokes.map((stroke) => renderStroke(stroke, stroke.id))}

			{currentStroke && renderStroke(currentStroke, "current-stroke")}
		</group>
	);
};

const Paint2D: React.FC<Paint2DProps> = ({
	isActive,
	isVisible,
	brushColor,
	brushSize,
	isErasing,
	onStrokesChange,
	strokes,
}) => {
	const handleAddStroke = useCallback(
		(stroke: Stroke) => {
			const newStrokes = [...strokes, stroke];
			onStrokesChange(newStrokes);
		},
		[strokes, onStrokesChange]
	);

	const handleRemoveStroke = useCallback(
		(strokeId: string) => {
			const newStrokes = strokes.filter((s) => s.id !== strokeId);
			onStrokesChange(newStrokes);
		},
		[strokes, onStrokesChange]
	);

	if (!isVisible) return null;

	return (
		<PaintLayer
			strokes={strokes}
			onAddStroke={handleAddStroke}
			onRemoveStroke={handleRemoveStroke}
			brushColor={brushColor}
			brushSize={brushSize}
			isErasing={isErasing}
			isActive={isActive}
		/>
	);
};

export default Paint2D;
export type { Stroke };
