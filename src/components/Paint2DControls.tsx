import React from "react";

interface Paint2DControlsProps {
	isActive: boolean;
	onToggle: () => void;
	brushColor: string;
	onBrushColorChange: (color: string) => void;
	brushSize: number;
	onBrushSizeChange: (size: number) => void;
	isErasing: boolean;
	onToggleEraser: () => void;
	onClearAll: () => void;
	strokeCount: number;
}

const Paint2DControls: React.FC<Paint2DControlsProps> = ({
	isActive,
	onToggle,
	brushColor,
	onBrushColorChange,
	brushSize,
	onBrushSizeChange,
	isErasing,
	onToggleEraser,
	onClearAll,
	strokeCount,
}) => {
	const buttonStyle = (isActiveBtn: boolean): React.CSSProperties => ({
		padding: "8px 16px",
		margin: "4px",
		border: "2px solid #ddd",
		borderRadius: "6px",
		background: isActiveBtn ? "#007acc" : "#f8f9fa",
		color: isActiveBtn ? "white" : "#333",
		cursor: "pointer",
		fontSize: "14px",
		fontWeight: "500",
		transition: "all 0.2s ease",
		userSelect: "none",
		display: "inline-flex",
		alignItems: "center",
		gap: "6px",
	});

	const eraserButtonStyle: React.CSSProperties = {
		...buttonStyle(isErasing),
		backgroundColor: isErasing ? "#dc3545" : "#f8f9fa",
		borderColor: isErasing ? "#dc3545" : "#ddd",
		color: isErasing ? "white" : "#333",
	};

	const clearButtonStyle: React.CSSProperties = {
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

	const sectionStyle: React.CSSProperties = {
		display: "flex",
		flexWrap: "wrap",
		gap: "8px",
		alignItems: "center",
		marginBottom: "8px",
	};

	const labelStyle: React.CSSProperties = {
		fontSize: "12px",
		fontWeight: "600",
		color: "#666",
		marginRight: "8px",
		textTransform: "uppercase",
		letterSpacing: "0.5px",
	};

	const inputStyle: React.CSSProperties = {
		padding: "4px 8px",
		border: "1px solid #ddd",
		borderRadius: "4px",
		fontSize: "14px",
		width: "60px",
	};

	const colorInputStyle: React.CSSProperties = {
		width: "40px",
		height: "30px",
		border: "1px solid #ddd",
		borderRadius: "4px",
		cursor: "pointer",
		padding: "0",
	};

	return (
		<div
			style={{
				background: "rgba(255, 255, 255, 0.95)",
				padding: "12px",
				borderRadius: "8px",
				border: "1px solid #ddd",
				marginBottom: "8px",
			}}
		>
			<div style={sectionStyle}>
				<span style={labelStyle}>2D Paint Mode</span>
				<button
					style={buttonStyle(isActive)}
					onClick={onToggle}
					title={
						isActive ? "Exit 2D Paint Mode" : "Enter 2D Paint Mode"
					}
				>
					🎨 {isActive ? "Exit Paint" : "Paint Mode"}
				</button>
			</div>

			{isActive && (
				<>
					<div style={sectionStyle}>
						<span style={labelStyle}>Brush</span>
						<input
							type="color"
							value={brushColor}
							onChange={(e) => onBrushColorChange(e.target.value)}
							style={colorInputStyle}
							title="Brush Color"
						/>
						<span style={{ fontSize: "12px", marginRight: "8px" }}>
							Size:
						</span>
						<input
							type="range"
							min="0.2"
							max="3"
							step="0.1"
							value={brushSize}
							onChange={(e) =>
								onBrushSizeChange(Number(e.target.value))
							}
							style={{ width: "80px" }}
						/>
						<input
							type="number"
							min="0.2"
							max="3"
							step="0.1"
							value={brushSize}
							onChange={(e) =>
								onBrushSizeChange(Number(e.target.value))
							}
							style={inputStyle}
						/>
					</div>

					<div style={sectionStyle}>
						<span style={labelStyle}>Tools</span>
						<button
							style={eraserButtonStyle}
							onClick={onToggleEraser}
							title={
								isErasing
									? "Switch to Brush"
									: "Switch to Eraser"
							}
						>
							{isErasing ? "🖌️ Brush" : "🧽 Eraser"}
						</button>
						<button
							style={clearButtonStyle}
							onClick={onClearAll}
							title="Clear all strokes"
							disabled={strokeCount === 0}
						>
							🗑️ Clear All ({strokeCount})
						</button>
					</div>

					<div
						style={{
							fontSize: "11px",
							color: "#666",
							fontStyle: "italic",
							marginTop: "8px",
						}}
					>
						💡 Click and drag to paint. Use eraser to remove
						individual strokes.
					</div>
				</>
			)}
		</div>
	);
};

export default Paint2DControls;
