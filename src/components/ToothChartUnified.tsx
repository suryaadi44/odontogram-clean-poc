import React, { useState, useRef, useCallback } from "react";
import { Canvas } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import ToothMesh from "./ToothMesh";
import ChartViewControls, { ChartViewControlsHandle } from "./CameraControls";
import ChartViewToolbar from "./CameraToolbar";
import Paint2D from "./Paint2D";
import { Stroke } from "../types/stroke";
import Paint2DControls from "./Paint2DControls";
import ToothAnnotations from "./ToothAnnotations";
import AnnotationCreateDialog from "./AnnotationCreateDialog";
import { ToothChartData, ToothGraphic, ChartTool } from "../types/tooth";
import { ToothAnnotation } from "../types/annotation";
import { ToothPositionData } from "../data/toothPositions";
import { ToothUtils } from "../utils/toothUtils";
import { ToothChartDataManager } from "../data/toothChartData";

interface ToothChartUnifiedProps {
	data: ToothChartData;
	onToothClick: (toothId: string) => void;
	onToothHover?: (toothId: string | null) => void;
	currentTool: ChartTool;
	onDataChange: (data: ToothChartData) => void;
}

const ToothChartUnified: React.FC<ToothChartUnifiedProps> = ({
	data,
	onToothClick,
	onToothHover = () => {},
	currentTool,
	onDataChange,
}) => {
	const handleToothClick = (
		toothId: string,
		viewType: "top" | "face",
		clickPosition?: [number, number, number]
	) => {
		if (is2DPaintMode) return;

		if (currentTool === ChartTool.Annotation) {
			const toothPosition = ToothPositionData.getPosition(toothId);
			const annotationPosition = clickPosition || [
				toothPosition.x,
				toothPosition.y + 20,
				toothPosition.z,
			];

			setAnnotationDialogData({
				toothId,
				position: annotationPosition,
				viewType,
			});
			setShowCreateAnnotationDialog(true);
		} else {
			onToothClick(toothId);
		}
	};

	const handleFaceToothClick = (
		toothId: string,
		clickPosition?: [number, number, number]
	) => {
		handleToothClick(toothId, "face", clickPosition);
	};

	const handleTopToothClick = (
		toothId: string,
		clickPosition?: [number, number, number]
	) => {
		handleToothClick(toothId, "top", clickPosition);
	};

	const handleAnnotationClick = useCallback((annotationId: string) => {
		setSelectedAnnotationId((prevId) =>
			prevId === annotationId ? null : annotationId
		);
	}, []);

	const handleCreateAnnotation = useCallback(
		(annotation: Omit<ToothAnnotation, "id" | "createdAt">) => {
			const updatedData = ToothChartDataManager.addAnnotation(
				data,
				annotation
			);
			onDataChange(updatedData);
			setShowCreateAnnotationDialog(false);
			setAnnotationDialogData(null);
		},
		[data, onDataChange]
	);

	const handleCancelCreateAnnotation = useCallback(() => {
		setShowCreateAnnotationDialog(false);
		setAnnotationDialogData(null);
	}, []);
	const [hoveredTooth, setHoveredTooth] = useState<string | null>(null);
	const [enableRotation, setEnableRotation] = useState(true);
	const [enablePan, setEnablePan] = useState(true);
	const [enableZoom, setEnableZoom] = useState(true);
	const [is2DPaintMode, setIs2DPaintMode] = useState(false);
	const [isPaintVisible, setIsPaintVisible] = useState(true);
	const [paintStrokes, setPaintStrokes] = useState<Stroke[]>([]);
	const [brushColor, setBrushColor] = useState("#ff0000");
	const [brushSize, setBrushSize] = useState(3);
	const [isErasing, setIsErasing] = useState(false);
	const [showCameraToolbar, setShowCameraToolbar] = useState(false);
	const cameraControlsRef = useRef<ChartViewControlsHandle>(null);

	const [selectedAnnotationId, setSelectedAnnotationId] = useState<
		string | null
	>(null);
	const [showCreateAnnotationDialog, setShowCreateAnnotationDialog] =
		useState(false);
	const [annotationDialogData, setAnnotationDialogData] = useState<{
		toothId: string;
		position: [number, number, number];
		viewType: "top" | "face";
	} | null>(null);

	const handleToothHover = (toothId: string | null) => {
		if (is2DPaintMode) return;

		setHoveredTooth(toothId);
		onToothHover(toothId);
	};

	const handleToggleRotation = useCallback(() => {
		setEnableRotation((prev) => !prev);
	}, []);

	const handleTogglePan = useCallback(() => {
		setEnablePan((prev) => !prev);
	}, []);

	const handleToggleZoom = useCallback(() => {
		setEnableZoom((prev) => !prev);
	}, []);

	const handleResetCamera = useCallback(() => {
		if (cameraControlsRef.current) {
			cameraControlsRef.current.resetCamera();
		}
		console.log("Camera reset requested");
	}, []);

	const handleToggle2DPaint = useCallback(() => {
		setIs2DPaintMode((prev) => {
			const newMode = !prev;
			if (newMode) {
				setEnableRotation(false);
				setEnablePan(false);
				setEnableZoom(false);
				setHoveredTooth(null);
				onToothHover(null);
				setTimeout(() => {
					if (cameraControlsRef.current) {
						cameraControlsRef.current.resetCamera();
					}
				}, 100);
			} else {
				setEnableRotation(true);
				setEnablePan(true);
				setEnableZoom(true);
				setIsErasing(false);
			}
			return newMode;
		});
	}, [onToothHover]);

	const handleToggleEraser = useCallback(() => {
		setIsErasing((prev) => !prev);
	}, []);

	const handleClearAllStrokes = useCallback(() => {
		setPaintStrokes([]);
	}, []);

	const handleTogglePaintVisibility = useCallback(() => {
		setIsPaintVisible((prev) => !prev);
	}, []);

	const handleToggleCameraToolbar = useCallback(() => {
		setShowCameraToolbar((prev) => !prev);
	}, []);

	const getFaceMaxillaryPosition = (
		toothId: string
	): [number, number, number] => {
		const position = ToothPositionData.getPosition(toothId);
		const isMaxillary = ToothPositionData.isMaxillary(toothId);

		if (!isMaxillary) return [1000, 1000, 1000];

		return [position.x, 35, position.z];
	};

	const getFaceMandibularPosition = (
		toothId: string
	): [number, number, number] => {
		const position = ToothPositionData.getPosition(toothId);
		const isMaxillary = ToothPositionData.isMaxillary(toothId);

		if (isMaxillary) return [1000, 1000, 1000];

		return [position.x, -35, position.z];
	};

	const getTopMaxillaryPosition = (
		toothId: string
	): [number, number, number] => {
		const position = ToothPositionData.getPosition(toothId);
		const isMaxillary = ToothPositionData.isMaxillary(toothId);

		if (!isMaxillary) return [1000, 1000, 1000];

		return [position.x, 15, 0];
	};

	const getTopMandibularPosition = (
		toothId: string
	): [number, number, number] => {
		const position = ToothPositionData.getPosition(toothId);
		const isMaxillary = ToothPositionData.isMaxillary(toothId);

		if (isMaxillary) return [1000, 1000, 1000];

		return [position.x, -15, 0];
	};

	const getTopRotation = (toothId: string): [number, number, number] => {
		const isMaxillary = ToothPositionData.isMaxillary(toothId);
		return isMaxillary ? [-Math.PI / 2, 0, 0] : [Math.PI / 2, 0, 0];
	};

	const renderPermanentToothNumber = (
		tooth: ToothGraphic,
		yPosition: number
	) => {
		if (tooth.isHideNumber || (!tooth.isVisible && !tooth.isImplant)) {
			return null;
		}

		const position = ToothPositionData.getPosition(tooth.toothID);
		const isSelected = data.selectedTeeth.includes(tooth.toothID);

		if (!ToothUtils.isPermanent(tooth.toothID)) {
			return null;
		}

		return (
			<Text
				key={`label-${tooth.toothID}`}
				position={[position.x, yPosition, 5]}
				fontSize={2.5}
				color={isSelected ? data.textHighlightColor : data.textColor}
				anchorX="center"
				anchorY="middle"
				fontWeight={isSelected ? "bold" : "normal"}
			>
				{tooth.toothID}
			</Text>
		);
	};

	const renderPrimaryToothNumber = (
		tooth: ToothGraphic,
		yPosition: number
	) => {
		if (tooth.isHideNumber) {
			return null;
		}

		const position = ToothPositionData.getPosition(tooth.toothID);
		const primaryLetter = ToothUtils.permanentToPrimary(tooth.toothID);

		if (!primaryLetter) {
			return null;
		}

		const isSelected = data.selectedTeeth.includes(primaryLetter);

		return (
			<Text
				key={`primary-label-${tooth.toothID}`}
				position={[position.x, yPosition, 5]}
				fontSize={2.0}
				color={isSelected ? data.textHighlightColor : "#8B4513"}
				anchorX="center"
				anchorY="middle"
				fontWeight={isSelected ? "bold" : "normal"}
			>
				{primaryLetter}
			</Text>
		);
	};

	const getFaceMaxillaryTooth = (tooth: ToothGraphic): ToothGraphic => ({
		...tooth,
		position: getFaceMaxillaryPosition(tooth.toothID),
		rotation: [0, 0, 0],
	});

	const getFaceMandibularTooth = (tooth: ToothGraphic): ToothGraphic => ({
		...tooth,
		position: getFaceMandibularPosition(tooth.toothID),
		rotation: [0, 0, 0],
	});

	const getTopMaxillaryTooth = (tooth: ToothGraphic): ToothGraphic => ({
		...tooth,
		position: getTopMaxillaryPosition(tooth.toothID),
		rotation: getTopRotation(tooth.toothID),
	});

	const getTopMandibularTooth = (tooth: ToothGraphic): ToothGraphic => ({
		...tooth,
		position: getTopMandibularPosition(tooth.toothID),
		rotation: getTopRotation(tooth.toothID),
	});

	return (
		<div
			style={{
				width: "100%",
				height: "600px",
				backgroundColor: data.backgroundColor,
				position: "relative",
			}}
		>
			<ChartViewToolbar
				enableRotation={enableRotation}
				enablePan={enablePan}
				enableZoom={enableZoom}
				isVisible={showCameraToolbar}
				is2DPaintMode={is2DPaintMode}
				isPaintVisible={isPaintVisible}
				onToggleRotation={handleToggleRotation}
				onTogglePan={handleTogglePan}
				onToggleZoom={handleToggleZoom}
				onResetCamera={handleResetCamera}
				onToggleVisibility={handleToggleCameraToolbar}
				onToggle2DPaint={handleToggle2DPaint}
				onTogglePaintVisibility={handleTogglePaintVisibility}
			/>

			{is2DPaintMode && (
				<div
					style={{
						position: "absolute",
						top: "20px",
						left: "20px",
						zIndex: 1000,
					}}
				>
					<Paint2DControls
						isActive={is2DPaintMode}
						onToggle={handleToggle2DPaint}
						brushColor={brushColor}
						onBrushColorChange={setBrushColor}
						brushSize={brushSize}
						onBrushSizeChange={setBrushSize}
						isErasing={isErasing}
						onToggleEraser={handleToggleEraser}
						onClearAll={handleClearAllStrokes}
						strokeCount={paintStrokes.length}
					/>
				</div>
			)}
			<Canvas
				camera={{
					position: [0, 0, 300],
					fov: 20,
					near: 0.1,
					far: 1000,
				}}
				shadows
			>
				<ambientLight intensity={0.6} />
				<directionalLight
					position={[50, 50, 50]}
					intensity={0.8}
					castShadow
					shadow-mapSize-width={2048}
					shadow-mapSize-height={2048}
				/>
				<pointLight position={[-50, -50, 50]} intensity={0.4} />
				<pointLight position={[0, 80, 30]} intensity={0.3} />
				<pointLight position={[0, -80, 30]} intensity={0.3} />
				<ChartViewControls
					ref={cameraControlsRef}
					enableRotation={enableRotation}
					enablePan={enablePan}
					enableZoom={enableZoom}
				/>
				<group>
					{data.teeth.map((tooth) => (
						<ToothMesh
							key={`face-maxillary-${tooth.toothID}`}
							tooth={getFaceMaxillaryTooth(tooth)}
							isSelected={data.selectedTeeth.includes(
								tooth.toothID
							)}
							onToothClick={handleFaceToothClick}
							onToothHover={handleToothHover}
							viewType="face"
							disableHover={is2DPaintMode}
						/>
					))}
				</group>
				<group>
					{data.teeth.map((tooth) => (
						<ToothMesh
							key={`top-maxillary-${tooth.toothID}`}
							tooth={getTopMaxillaryTooth(tooth)}
							isSelected={data.selectedTeeth.includes(
								tooth.toothID
							)}
							onToothClick={handleTopToothClick}
							onToothHover={handleToothHover}
							viewType="top"
							disableHover={is2DPaintMode}
						/>
					))}
				</group>
				<group>
					{data.teeth
						.filter(
							(tooth) =>
								ToothPositionData.isMaxillary(tooth.toothID) &&
								tooth.isVisible
						)
						.map((tooth) => renderPermanentToothNumber(tooth, 5))}
					{data.teeth
						.filter(
							(tooth) =>
								!ToothPositionData.isMaxillary(tooth.toothID) &&
								tooth.isVisible
						)
						.map((tooth) => renderPermanentToothNumber(tooth, -5))}
				</group>
				<group>
					{data.teeth
						.filter(
							(tooth) =>
								ToothPositionData.isMaxillary(tooth.toothID) &&
								tooth.isVisible &&
								tooth.isPrimaryCounterpartActive
						)
						.map((tooth) => renderPrimaryToothNumber(tooth, 8))}
					{data.teeth
						.filter(
							(tooth) =>
								!ToothPositionData.isMaxillary(tooth.toothID) &&
								tooth.isVisible &&
								tooth.isPrimaryCounterpartActive
						)
						.map((tooth) => renderPrimaryToothNumber(tooth, -8))}
				</group>{" "}
				<mesh position={[0, 0, 1]}>
					<boxGeometry args={[120, 0.5, 0.5]} />
					<meshStandardMaterial color="#666666" />
				</mesh>
				<group>
					{data.teeth.map((tooth) => (
						<ToothMesh
							key={`top-mandibular-${tooth.toothID}`}
							tooth={getTopMandibularTooth(tooth)}
							isSelected={data.selectedTeeth.includes(
								tooth.toothID
							)}
							onToothClick={handleTopToothClick}
							onToothHover={handleToothHover}
							viewType="top"
							disableHover={is2DPaintMode}
						/>
					))}
				</group>
				<group>
					{data.teeth.map((tooth) => (
						<ToothMesh
							key={`face-mandibular-${tooth.toothID}`}
							tooth={getFaceMandibularTooth(tooth)}
							isSelected={data.selectedTeeth.includes(
								tooth.toothID
							)}
							onToothClick={handleFaceToothClick}
							onToothHover={handleToothHover}
							viewType="face"
							disableHover={is2DPaintMode}
						/>
					))}
				</group>
				<Paint2D
					isActive={is2DPaintMode}
					isVisible={isPaintVisible}
					brushColor={brushColor}
					brushSize={brushSize}
					isErasing={isErasing}
					onStrokesChange={setPaintStrokes}
					strokes={paintStrokes}
				/>
				<ToothAnnotations
					annotations={data.annotations}
					selectedAnnotationId={selectedAnnotationId}
					onAnnotationClick={handleAnnotationClick}
					// cameraControlsRef={cameraControlsRef}
				/>
			</Canvas>

			{showCreateAnnotationDialog && annotationDialogData && (
				<AnnotationCreateDialog
					isOpen={showCreateAnnotationDialog}
					toothId={annotationDialogData.toothId}
					position={annotationDialogData.position}
					viewType={annotationDialogData.viewType}
					onSave={handleCreateAnnotation}
					onCancel={handleCancelCreateAnnotation}
				/>
			)}

			{hoveredTooth && !is2DPaintMode && (
				<div
					style={{
						position: "absolute",
						top: "10px",
						left: "10px",
						background: "rgba(0, 0, 0, 0.8)",
						color: "white",
						padding: "8px 12px",
						borderRadius: "4px",
						fontSize: "14px",
						pointerEvents: "none",
						zIndex: 1000,
					}}
				>
					Tooth {hoveredTooth}
				</div>
			)}
		</div>
	);
};

export default ToothChartUnified;
