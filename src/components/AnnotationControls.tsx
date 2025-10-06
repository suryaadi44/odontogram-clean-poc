import React from "react";
import { ToothAnnotation } from "../types/annotation";

interface AnnotationControlsProps {
	annotations: ToothAnnotation[];
	selectedAnnotationId: string | null;
	onSelectAnnotation: (annotationId: string | null) => void;
	onDeleteAnnotation: (annotationId: string) => void;
	onToggleAnnotationVisibility: (annotationId: string) => void;
}

const AnnotationControls: React.FC<AnnotationControlsProps> = ({
	annotations,
	selectedAnnotationId,
	onSelectAnnotation,
	onDeleteAnnotation,
	onToggleAnnotationVisibility,
}) => {
	return (
		<div
			style={{
				backgroundColor: "white",
				border: "1px solid #ddd",
				borderRadius: "8px",
				padding: "16px",
				marginBottom: "16px",
			}}
		>
			<h3 style={{ margin: "0 0 12px 0", fontSize: "16px" }}>
				Annotations
			</h3>

			<div style={{ marginBottom: "16px" }}>
				<p
					style={{
						margin: "8px 0 0 0",
						fontSize: "12px",
						color: "#666",
						fontStyle: "italic",
					}}
				>
					Click on a tooth to add an annotation
				</p>
			</div>

			{annotations.length > 0 && (
				<div>
					<h4 style={{ margin: "0 0 8px 0", fontSize: "14px" }}>
						Existing Annotations ({annotations.length})
					</h4>
					<div style={{ maxHeight: "200px", overflowY: "auto" }}>
						{annotations.map((annotation, index) => (
							<div
								key={annotation.id}
								style={{
									display: "flex",
									alignItems: "center",
									padding: "8px",
									backgroundColor:
										selectedAnnotationId === annotation.id
											? "#e3f2fd"
											: "#f9f9f9",
									border: "1px solid #eee",
									borderRadius: "4px",
									marginBottom: "4px",
									cursor: "pointer",
								}}
								onClick={() =>
									onSelectAnnotation(
										selectedAnnotationId === annotation.id
											? null
											: annotation.id
									)
								}
							>
								<span
									style={{
										width: "20px",
										height: "20px",
										borderRadius: "50%",
										backgroundColor: annotation.isVisible
											? "#007acc"
											: "#ccc",
										color: "white",
										display: "flex",
										alignItems: "center",
										justifyContent: "center",
										fontSize: "10px",
										marginRight: "8px",
										flexShrink: 0,
									}}
								>
									{index + 1}
								</span>
								<div style={{ flex: 1, minWidth: 0 }}>
									<div
										style={{
											fontWeight: "bold",
											fontSize: "12px",
											overflow: "hidden",
											textOverflow: "ellipsis",
											whiteSpace: "nowrap",
										}}
									>
										{annotation.text}
									</div>
									<div
										style={{
											fontSize: "10px",
											color: "#666",
											overflow: "hidden",
											textOverflow: "ellipsis",
											whiteSpace: "nowrap",
										}}
									>
										Tooth {annotation.toothId}
									</div>
								</div>
								<div
									style={{
										display: "flex",
										gap: "4px",
										marginLeft: "8px",
									}}
								>
									<button
										onClick={(e) => {
											e.stopPropagation();
											onToggleAnnotationVisibility(
												annotation.id
											);
										}}
										style={{
											padding: "4px 6px",
											backgroundColor:
												annotation.isVisible
													? "#28a745"
													: "#6c757d",
											color: "white",
											border: "none",
											borderRadius: "3px",
											cursor: "pointer",
											fontSize: "10px",
										}}
										title={
											annotation.isVisible
												? "Hide"
												: "Show"
										}
									>
										{annotation.isVisible ? "👁️" : "🚫"}
									</button>
									<button
										onClick={(e) => {
											e.stopPropagation();
											onDeleteAnnotation(annotation.id);
										}}
										style={{
											padding: "4px 6px",
											backgroundColor: "#dc3545",
											color: "white",
											border: "none",
											borderRadius: "3px",
											cursor: "pointer",
											fontSize: "10px",
										}}
										title="Delete"
									>
										🗑️
									</button>
								</div>
							</div>
						))}
					</div>
				</div>
			)}
		</div>
	);
};

export default AnnotationControls;
