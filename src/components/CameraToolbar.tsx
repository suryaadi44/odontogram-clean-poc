import React from "react";

interface ChartViewToolbarProps {
	enableRotation: boolean;
	enablePan: boolean;
	enableZoom: boolean;
	isVisible: boolean;
	is2DPaintMode: boolean;
	isPaintVisible: boolean;
	onToggleRotation: () => void;
	onTogglePan: () => void;
	onToggleZoom: () => void;
	onResetCamera: () => void;
	onToggleVisibility: () => void;
	onToggle2DPaint: () => void;
	onTogglePaintVisibility: () => void;
}

const ChartViewToolbar: React.FC<ChartViewToolbarProps> = ({
	enableRotation,
	enablePan,
	enableZoom,
	isVisible,
	is2DPaintMode,
	isPaintVisible,
	onToggleRotation,
	onTogglePan,
	onToggleZoom,
	onResetCamera,
	onToggleVisibility,
	onToggle2DPaint,
	onTogglePaintVisibility,
}) => {
	const buttonStyle = (isActive: boolean): React.CSSProperties => ({
		padding: "8px 16px",
		margin: "4px",
		border: "2px solid #ddd",
		borderRadius: "6px",
		background: isActive ? "#007acc" : "#f8f9fa",
		color: isActive ? "white" : "#333",
		cursor: "pointer",
		fontSize: "14px",
		fontWeight: "500",
		transition: "all 0.2s ease",
		userSelect: "none",
		display: "inline-flex",
		alignItems: "center",
		gap: "6px",
	});

	const resetButtonStyle: React.CSSProperties = {
		padding: "8px 16px",
		margin: "4px",
		border: "2px solid #dc3545",
		borderRadius: "6px",
		background: "#dc3545",
		color: "white",
		cursor: "pointer",
		fontSize: "14px",
		fontWeight: "500",
		transition: "all 0.2s ease",
		userSelect: "none",
		display: "inline-flex",
		alignItems: "center",
		gap: "6px",
	};

	const toggleButtonStyle = (isActive: boolean): React.CSSProperties => ({
		position: "absolute",
		top: "20px",
		right: "20px",
		zIndex: 1001,
		padding: "8px",
		borderRadius: "6px",
		background: isActive ? "#007acc" : "#f8f9fa",
		color: "white",
		cursor: "pointer",
		fontSize: "16px",
		transition: "all 0.2s ease",
		userSelect: "none",
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
		width: "40px",
		height: "40px",
		boxShadow: "0 2px 8px rgba(0, 122, 204, 0.3)",
	});

	const containerStyle: React.CSSProperties = {
		position: "absolute",
		top: "70px",
		right: "20px",
		zIndex: 1000,
		background: "rgba(255, 255, 255, 0.95)",
		padding: "12px",
		borderRadius: "8px",
		boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
		backdropFilter: "blur(10px)",
		border: "1px solid rgba(255, 255, 255, 0.2)",
		display: isVisible ? "flex" : "none",
		flexDirection: "column",
		gap: "8px",
		minWidth: "280px",
		transform: isVisible ? "translateY(0)" : "translateY(-10px)",
		opacity: isVisible ? 1 : 0,
		transition: "all 0.3s ease",
	};

	const sectionStyle: React.CSSProperties = {
		display: "flex",
		flexWrap: "wrap",
		gap: "4px",
		alignItems: "center",
	};

	const labelStyle: React.CSSProperties = {
		fontSize: "12px",
		fontWeight: "600",
		color: "#666",
		marginBottom: "4px",
		textTransform: "uppercase",
		letterSpacing: "0.5px",
	};

	const separatorStyle: React.CSSProperties = {
		height: "1px",
		background: "#e0e0e0",
		margin: "8px 0",
	};

	return (
		<>
			<button
				style={toggleButtonStyle(isVisible)}
				onClick={onToggleVisibility}
				title={
					isVisible
						? "Hide Chart View Controls"
						: "Show Chart View Controls"
				}
			>
				{isVisible ? "✕" : "⚙️"}
			</button>{" "}
			<div style={containerStyle}>
				<div style={labelStyle}>Chart View Controls</div>

				<div style={sectionStyle}>
					<button
						style={buttonStyle(is2DPaintMode)}
						onClick={onToggle2DPaint}
						title={
							is2DPaintMode
								? "Exit 2D Paint Mode"
								: "Enter 2D Paint Mode"
						}
					>
						🎨 {is2DPaintMode ? "Exit Paint" : "2D Paint"}
					</button>
					<button
						style={buttonStyle(isPaintVisible)}
						onClick={onTogglePaintVisibility}
						title={
							isPaintVisible
								? "Hide Paint Layer"
								: "Show Paint Layer"
						}
					>
						👁️ {isPaintVisible ? "Hide Paint" : "Show Paint"}
					</button>
				</div>

				<div style={separatorStyle}></div>

				<div style={sectionStyle}>
					<button
						style={buttonStyle(enableRotation)}
						onClick={onToggleRotation}
						title={
							enableRotation ? "Lock Rotation" : "Enable Rotation"
						}
					>
						🔄 {enableRotation ? "Rotate" : "🔒 Rotate"}
					</button>

					<button
						style={buttonStyle(enablePan)}
						onClick={onTogglePan}
						title={
							enablePan
								? "Lock Pan/Movement"
								: "Enable Pan/Movement"
						}
					>
						↔️ {enablePan ? "Pan" : "🔒 Pan"}
					</button>

					<button
						style={buttonStyle(enableZoom)}
						onClick={onToggleZoom}
						title={enableZoom ? "Lock Zoom" : "Enable Zoom"}
					>
						🔍 {enableZoom ? "Zoom" : "🔒 Zoom"}
					</button>
				</div>

				<div style={separatorStyle}></div>

				<div style={sectionStyle}>
					<button
						style={resetButtonStyle}
						onClick={onResetCamera}
						title="Reset camera to default position"
					>
						🎯 Reset Camera
					</button>
				</div>
			</div>
		</>
	);
};

export default ChartViewToolbar;
