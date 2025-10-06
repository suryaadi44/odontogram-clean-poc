import React from "react";
import { Html } from "@react-three/drei";
import { ToothAnnotation } from "../types/annotation";

interface AnnotationMarkerProps {
	annotation: ToothAnnotation;
	index: number;
	isSelected: boolean;
	onClick: (annotation: ToothAnnotation) => void;
}

const AnnotationMarker: React.FC<AnnotationMarkerProps> = ({
	annotation,
	index,
	isSelected,
	onClick,
}) => {
	return (
		<Html position={annotation.position} sprite>
			<div
				style={{
					position: "relative",
					cursor: "pointer",
				}}
				onClick={() => onClick(annotation)}
			>
				<svg
					height="34"
					width="34"
					transform="translate(-16 -16)"
					style={{ cursor: "pointer" }}
				>
					<circle
						cx="17"
						cy="17"
						r="16"
						stroke="white"
						strokeWidth="2"
						fill={
							isSelected
								? "rgba(65, 105, 225, 0.8)"
								: "rgba(0, 0, 0, 0.66)"
						}
					/>
					<text
						x="12"
						y="22"
						fill="white"
						fontSize={17}
						fontFamily="monospace"
						style={{ pointerEvents: "none" }}
					>
						{index + 1}
					</text>
				</svg>

				{annotation.text && isSelected && (
					<div
						style={{
							position: "absolute",
							top: "40px",
							left: "50%",
							transform: "translateX(-50%)",
							backgroundColor: "rgba(0, 0, 0, 0.9)",
							color: "white",
							padding: "8px 12px",
							borderRadius: "4px",
							fontSize: "12px",
							maxWidth: "200px",
							whiteSpace: "pre-wrap",
							pointerEvents: "none",
							zIndex: 1000,
							boxShadow: "0 2px 8px rgba(0, 0, 0, 0.3)",
						}}
					>
						<div
							style={{ fontWeight: "bold", marginBottom: "4px" }}
						>
							{annotation.text}
						</div>
						<div
							dangerouslySetInnerHTML={{
								__html: annotation.text,
							}}
						/>
					</div>
				)}
			</div>
		</Html>
	);
};

export default AnnotationMarker;
