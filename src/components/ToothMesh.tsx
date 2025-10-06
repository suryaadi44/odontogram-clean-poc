import React, { useRef, useState, Suspense } from "react";
import { ThreeEvent } from "@react-three/fiber";
import { Group } from "three";
import { useOBJModel } from "../hooks/useOBJModel";
import { ToothGraphic } from "../types/tooth";
import { ToothPositionData } from "../data/toothPositions";
import { ToothChartDataManager } from "../data/toothChartData";
import RCTLines from "./RCTLines";

const primaryToggleShiftAmount = 20;

interface ToothMeshProps {
	tooth: ToothGraphic;
	isSelected: boolean;
	onToothClick: (
		toothId: string,
		clickPosition?: [number, number, number]
	) => void;
	onToothHover: (toothId: string | null) => void;
	viewType?: "top" | "face";
	disableHover?: boolean;
}

const ToothModel: React.FC<{
	tooth: ToothGraphic;
	isSelected: boolean;
	hovered: boolean;
	isMaxillary: boolean;
}> = ({ tooth, isSelected, hovered, isMaxillary }) => {
	const modelPath = `/models/${ToothChartDataManager.getToothModel(
		tooth.toothID
	)}`;
	const implantModelPath = `/models/implant.obj`;

	const getBaseColor = () => {
		if (isSelected) return "#FFD700";
		if (hovered) return "#ADD8E6";
		return tooth.defaultColor;
	};

	const toothModel = useOBJModel(
		modelPath,
		getBaseColor(),
		tooth.surfaceColors,
		tooth.isImplant, // hideCementum when it's an implant
		false,
		isSelected,
		hovered,
        tooth.isPrimaryCounterpartActive 
	);

	const implantModel = useOBJModel(
		implantModelPath,
		"#C0C0C0",
		{},
		false,
		true,
		isSelected,
		hovered
	);

	return (
		<group>
			<primitive object={toothModel} />

			{tooth.isImplant && (
				<group
					position={[0, 0, 0]}
					scale={[0.8, 0.8, 0.8]}
					rotation={isMaxillary ? [Math.PI, 0, 0] : [0, 0, 0]}
				>
					<primitive object={implantModel} />
				</group>
			)}
		</group>
	);
};

const ToothMesh: React.FC<ToothMeshProps> = ({
	tooth,
	isSelected,
	onToothClick,
	onToothHover,
	viewType = "face",
	disableHover = false,
}) => {
	const groupRef = useRef<Group>(null);
	const [hovered, setHovered] = useState(false);

	const isMaxillary = ToothPositionData.isMaxillary(tooth.toothID);
	// const needsFlip = !isNaN(toothNum) && toothNum >= 9 && toothNum <= 24;
	const needsFlip = !ToothPositionData.isRight(tooth.toothID);
	const flipScale: [number, number, number] = needsFlip
		? [-1, 1, 1]
		: [1, 1, 1];

	const degreesToRadians = (degrees: number) => degrees * (Math.PI / 180);

	let adjustedShiftO = tooth.shiftO;
	if (tooth.isPrimaryCounterpartActive) {
		adjustedShiftO = tooth.shiftO - primaryToggleShiftAmount;
	}

	adjustedShiftO = isMaxillary ? -adjustedShiftO : adjustedShiftO;
	// const adjustedShiftM = needsFlip ? tooth.shiftM : -tooth.shiftM;

	const adjustedRotate = needsFlip ? -tooth.rotate : tooth.rotate;
	const adjustedTipB = isMaxillary ? -tooth.tipB : tooth.tipB;
	const adjustedTipM = isMaxillary ? tooth.tipM : -tooth.tipM;

	const toothRotation: [number, number, number] = [
		degreesToRadians(adjustedTipB), // X-axis: Buccal/Lingual tip (positive = buccal)
		degreesToRadians(adjustedRotate), // Y-axis: Rotation (positive = clockwise from occlusal)
		degreesToRadians(adjustedTipM), // Z-axis: Mesial/Distal tip (positive = mesial)
	];

	const toothTranslation: [number, number, number] = [
		tooth.shiftM, // X-axis: Mesial/Distal shift (positive = mesial)
		adjustedShiftO, // Y-axis: Occlusal/Apical shift (positive = occlusal)
		tooth.shiftB, // Z-axis: Buccal/Lingual shift (positive = buccal)
	];

	const handleClick = (e: ThreeEvent<MouseEvent>) => {
		e.stopPropagation();

		let clickPosition: [number, number, number] | undefined;
		if (e.intersections && e.intersections.length > 0) {
			const intersection = e.intersections[0];
			const worldPoint = intersection.point;
			clickPosition = [worldPoint.x, worldPoint.y, worldPoint.z];
		}

		onToothClick(tooth.toothID, clickPosition);
	};

	const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
		if (disableHover) return;
		e.stopPropagation();
		setHovered(true);
		onToothHover(tooth.toothID);
		document.body.style.cursor = "pointer";
	};

	const handlePointerOut = (e: ThreeEvent<PointerEvent>) => {
		if (disableHover) return;
		e.stopPropagation();
		setHovered(false);
		onToothHover(null);
		document.body.style.cursor = "default";
	};

	if (!tooth.isVisible) {
		return null;
	}

	const getFallbackGeometry = () => {
		const getColor = () => {
			if (isSelected) return "#FFD700";
			if (hovered) return "#ADD8E6";
			return tooth.defaultColor;
		};

		if (tooth.isImplant) {
			return (
				<group>
					<mesh position={[0, isMaxillary ? 3 : -3, 0]}>
						<boxGeometry args={[3, 4, 3]} />
						<meshStandardMaterial
							color={getColor()}
							transparent
							opacity={tooth.isVisible ? 1.0 : 0.3}
						/>
					</mesh>

					<mesh position={[0, isMaxillary ? -2 : 2, 0]}>
						<cylinderGeometry args={[1, 1.5, 6]} />
						<meshStandardMaterial
							color="#F5F5DC"
							transparent
							opacity={tooth.isVisible ? 0.2 : 0.1}
						/>
					</mesh>

					<mesh position={[0, 0, 0]} scale={[0.8, 0.8, 0.8]}>
						<cylinderGeometry args={[1.5, 1.5, 12]} />
						<meshStandardMaterial
							color="#C0C0C0"
							metalness={0.8}
							roughness={0.2}
						/>
					</mesh>
				</group>
			);
		}

		return (
			<group>
				{/* Crown */}
				<mesh position={[0, isMaxillary ? 3 : -3, 0]}>
					<boxGeometry args={[3, 4, 3]} />
					<meshStandardMaterial
						color={getColor()}
						transparent
						opacity={tooth.isVisible ? 1.0 : 0.3}
					/>
				</mesh>

				{/* Root */}
				<mesh position={[0, isMaxillary ? -2 : 2, 0]}>
					<cylinderGeometry args={[1, 1.5, 6]} />
					<meshStandardMaterial
						color="#F5F5DC"
						transparent
						opacity={tooth.isVisible ? 0.8 : 0.2}
					/>
				</mesh>
			</group>
		);
	};

	return (
		<group
			ref={groupRef}
			position={tooth.position}
			rotation={tooth.rotation}
			scale={flipScale}
			onClick={handleClick}
			onPointerOver={handlePointerOver}
			onPointerOut={handlePointerOut}
		>
			<group position={toothTranslation} rotation={toothRotation}>
				<Suspense fallback={getFallbackGeometry()}>
					<ToothModel
						tooth={tooth}
						isSelected={isSelected}
						hovered={hovered}
						isMaxillary={isMaxillary}
					/>
				</Suspense>

				{tooth.isRCT && (
					<RCTLines
						toothID={tooth.toothID}
						color={tooth.colorRCT}
						opacity={0.9}
						visible={true}
						needsFlip={needsFlip}
					/>
				)}
			</group>

			{tooth.drawBigX && (
				<group
					position={toothTranslation}
					renderOrder={1000}
					scale={[0.8, 0.8, 0.8]}
				>
					{viewType === "face" && (
						<group position={[0, 0, 15]} renderOrder={1000}>
							<mesh
								rotation={[0, 0, Math.PI / 4]}
								renderOrder={1001}
							>
								<boxGeometry args={[12, 1.5, 1.5]} />
								<meshBasicMaterial
									color={tooth.colorX}
									depthTest={false}
									depthWrite={false}
									transparent={false}
									side={2}
								/>
							</mesh>
							<mesh
								rotation={[0, 0, -Math.PI / 4]}
								renderOrder={1002}
							>
								<boxGeometry args={[12, 1.5, 1.5]} />
								<meshBasicMaterial
									color={tooth.colorX}
									depthTest={false}
									depthWrite={false}
									transparent={false}
									side={2}
								/>
							</mesh>
						</group>
					)}

					{viewType === "top" && (
						<group
							position={[0, isMaxillary ? -15 : 15, 0]}
							rotation={[Math.PI / 2, 0, 0]}
							renderOrder={1000}
						>
							<mesh
								rotation={[0, 0, Math.PI / 4]}
								renderOrder={1001}
							>
								<boxGeometry args={[10, 1, 1]} />
								<meshBasicMaterial
									color={tooth.colorX}
									depthTest={false}
									depthWrite={false}
									transparent={false}
									side={2}
								/>
							</mesh>
							<mesh
								rotation={[0, 0, -Math.PI / 4]}
								renderOrder={1002}
							>
								<boxGeometry args={[10, 1, 1]} />
								<meshBasicMaterial
									color={tooth.colorX}
									depthTest={false}
									depthWrite={false}
									transparent={false}
									side={2}
								/>
							</mesh>
						</group>
					)}
				</group>
			)}
		</group>
	);
};

export default ToothMesh;
