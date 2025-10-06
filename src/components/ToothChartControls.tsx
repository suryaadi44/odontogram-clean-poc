import React from "react";
import { ToothChartData, ChartTool, ToothSurface } from "../types/tooth";
import { ToothUtils } from "../utils/toothUtils";
import AnnotationControls from "./AnnotationControls";
import ToothMovementControls from "./ToothMovementControls";

interface ToothChartControlsProps {
	data: ToothChartData;
	currentTool: ChartTool;
	selectedColor: string;
	selectedTeeth: string[];
	onToolChange: (tool: ChartTool) => void;
	onColorChange: (color: string) => void;
	onSetToothVisible: (toothId: string, visible: boolean) => void;
	onSetToothColor: (toothId: string, color: string) => void;
	onSetSurfaceColor: (
		toothId: string,
		surface: string,
		color: string
	) => void;
	onToggleExtraction: (toothId: string) => void;
	onToggleRCT: (toothId: string) => void;
	onToggleImplant: (toothId: string) => void;
	onToggleMissing: (toothId: string) => void;
	onClearSelection: () => void;
	onSelectSurface: (surface: ToothSurface | null) => void;
	onTogglePrimaryForSelected: () => void;
	onSetAllToPrimary: () => void;
	onSetAllToPermanent: () => void;
	onDataChange: (data: ToothChartData) => void;
}

const ToothChartControls: React.FC<ToothChartControlsProps> = ({
	data,
	currentTool,
	selectedColor,
	selectedTeeth,
	onToolChange,
	onColorChange,
	onSetToothColor,
	onSetSurfaceColor,
	onToggleExtraction,
	onToggleRCT,
	onToggleImplant,
	onToggleMissing,
	onClearSelection,
	onSelectSurface,
	onTogglePrimaryForSelected,
	onSetAllToPrimary,
	onSetAllToPermanent,
	onDataChange,
}) => {
	const predefinedColors = [
		{ name: "Black", color: "#000000" },
		{ name: "White", color: "#FFFFFF" },
		{ name: "Gray", color: "#808080" },
		{ name: "Red", color: "#FF0000" },
		{ name: "Blue", color: "#0000FF" },
		{ name: "Green", color: "#008000" },
		{ name: "Yellow", color: "#FFFF00" },
		{ name: "Orange", color: "#FFA500" },
	];

	const hasSelection = selectedTeeth.length > 0;

	const getPrimaryState = () => {
		const teethWithPrimaryCounterparts =
			ToothUtils.getTeethWithPrimaryCounterparts();
		const primaryTeeth = teethWithPrimaryCounterparts.filter((toothId) => {
			const tooth = data.teeth.find((t) => t.toothID === toothId);
			return tooth?.isPrimaryCounterpartActive;
		});

		const allArePrimary =
			primaryTeeth.length === teethWithPrimaryCounterparts.length;
		const allArePermanent = primaryTeeth.length === 0;
		const someArePrimary =
			primaryTeeth.length > 0 &&
			primaryTeeth.length < teethWithPrimaryCounterparts.length;

		return {
			allArePrimary,
			allArePermanent,
			someArePrimary,
			primaryCount: primaryTeeth.length,
			totalCount: teethWithPrimaryCounterparts.length,
		};
	};

	const primaryState = getPrimaryState();

	const applyToSelectedTeeth = (action: (toothId: string) => void) => {
		selectedTeeth.forEach(action);
	};

	const renderControlGroups = () => {
		switch (currentTool) {
			case ChartTool.Pointer:
				return (
					<>
						<div
							className="tooth-movement-controls"
							style={{
								padding: "20px",
								backgroundColor: "#f8f9fa",
								borderRadius: "8px",
								margin: "10px",
								border: "1px solid #dee2e6",
							}}
						>
							<div style={{ marginBottom: "2px" }}>
								<h4 style={{ color: "#2c3e50" }}>Set Color</h4>
								<div
									style={{
										display: "flex",
										gap: "5px",
										flexWrap: "wrap",
										marginBottom: "2px",
									}}
								>
									{predefinedColors.map((colorItem) => (
										<div
											key={colorItem.name}
											style={{ textAlign: "center" }}
										>
											<div
												style={{
													width: "20px",
													height: "20px",
													backgroundColor:
														colorItem.color,
													border:
														selectedColor ===
														colorItem.color
															? "3px solid #000"
															: "1px solid #ccc",
													cursor: "pointer",
													borderRadius: "4px",
												}}
												onClick={() =>
													onColorChange(
														colorItem.color
													)
												}
												title={colorItem.name}
											/>
											<small style={{ fontSize: "10px" }}>
												{colorItem.name}
											</small>
										</div>
									))}
								</div>
							</div>

							<div style={{ marginBottom: "2px" }}>
								<h4 style={{ color: "#2c3e50" }}>Treatment</h4>
								<div
									style={{
										display: "flex",
										gap: "2px",
										flexWrap: "wrap",
									}}
								>
									<button
										onClick={() =>
											applyToSelectedTeeth(
												onToggleExtraction
											)
										}
										disabled={!hasSelection}
										style={{
											padding: "4px 8px",
											backgroundColor: hasSelection
												? "#ff6b6b"
												: "#ccc",
											color: "white",
											border: "none",
											borderRadius: "4px",
											cursor: hasSelection
												? "pointer"
												: "not-allowed",
											fontSize: "10px",
										}}
									>
										Toggle Extraction (X)
									</button>

									<button
										onClick={() =>
											applyToSelectedTeeth(onToggleRCT)
										}
										disabled={!hasSelection}
										style={{
											padding: "4px 8px",
											backgroundColor: hasSelection
												? "#4ecdc4"
												: "#ccc",
											color: "white",
											border: "none",
											borderRadius: "4px",
											cursor: hasSelection
												? "pointer"
												: "not-allowed",
											fontSize: "10px",
										}}
									>
										Toggle RCT
									</button>

									<button
										onClick={() =>
											applyToSelectedTeeth(
												onToggleImplant
											)
										}
										disabled={!hasSelection}
										style={{
											padding: "4px 8px",
											backgroundColor: hasSelection
												? "#FFA500"
												: "#ccc",
											color: "white",
											border: "none",
											borderRadius: "4px",
											cursor: hasSelection
												? "pointer"
												: "not-allowed",
											fontSize: "10px",
										}}
									>
										Toggle Implant
									</button>

									<button
										onClick={() =>
											applyToSelectedTeeth(
												onToggleMissing
											)
										}
										disabled={!hasSelection}
										style={{
											padding: "4px 8px",
											backgroundColor: hasSelection
												? "#95a5a6"
												: "#ccc",
											color: "white",
											border: "none",
											borderRadius: "4px",
											cursor: hasSelection
												? "pointer"
												: "not-allowed",
											fontSize: "10px",
										}}
									>
										Toggle Missing
									</button>

									<button
										onClick={() => {
											if (data.selectedSurface) {
												applyToSelectedTeeth(
													(toothId) =>
														onSetSurfaceColor(
															toothId,
															data.selectedSurface!,
															selectedColor
														)
												);
											} else {
												applyToSelectedTeeth(
													(toothId) =>
														onSetToothColor(
															toothId,
															selectedColor
														)
												);
											}
										}}
										disabled={!hasSelection}
										style={{
											padding: "4px 8px",
											backgroundColor: hasSelection
												? "#3498db"
												: "#ccc",
											color: "white",
											border: "none",
											borderRadius: "4px",
											cursor: hasSelection
												? "pointer"
												: "not-allowed",
											fontSize: "10px",
										}}
									>
										Apply Color{" "}
										{data.selectedSurface
											? `to ${data.selectedSurface} Surface`
											: "to Whole Tooth"}
									</button>
								</div>
							</div>

							<div style={{ marginBottom: "2px" }}>
								<h4 style={{ color: "#2c3e50" }}>
									Surface Selection
								</h4>
								<div
									style={{
										display: "flex",
										gap: "2px",
										flexWrap: "wrap",
										marginBottom: "2px",
									}}
								>
									<button
										onClick={() => onSelectSurface(null)}
										style={{
											padding: "4px 8px",
											backgroundColor:
												!data.selectedSurface
													? "#2c3e50"
													: "#bdc3c7",
											color: "white",
											border: "none",
											borderRadius: "4px",
											cursor: "pointer",
											fontSize: "10px",
										}}
									>
										Whole Tooth
									</button>
									{Object.values(ToothSurface).map(
										(surface) => (
											<button
												key={surface}
												onClick={() =>
													onSelectSurface(surface)
												}
												style={{
													padding: "4px 8px",
													backgroundColor:
														data.selectedSurface ===
														surface
															? "#9b59b6"
															: "#bdc3c7",
													color: "white",
													border: "none",
													borderRadius: "4px",
													cursor: "pointer",
													fontSize: "10px",
												}}
											>
												{surface} Surface
											</button>
										)
									)}
								</div>
								<p
									style={{
										fontSize: "10px",
										color: "#7f8c8d",
										margin: 0,
									}}
								>
									Selected Surface:{" "}
									{data.selectedSurface
										? `${data.selectedSurface} Surface`
										: "Whole Tooth"}
								</p>
							</div>

							<div style={{ marginBottom: "2px" }}>
								<h4 style={{ color: "#2c3e50" }}>
									Primary Tooth
								</h4>

								<div
									style={{
										display: "flex",
										gap: "2px",
										flexWrap: "wrap",
									}}
								>
									<button
										onClick={onTogglePrimaryForSelected}
										disabled={!hasSelection}
										style={{
											padding: "4px 8px",
											backgroundColor: hasSelection
												? "#9b59b6"
												: "#ccc",
											color: "white",
											border: "none",
											borderRadius: "4px",
											cursor: hasSelection
												? "pointer"
												: "not-allowed",
											fontSize: "10px",
										}}
									>
										Toggle Primary (Selected)
									</button>

									<button
										onClick={onSetAllToPrimary}
										disabled={primaryState.allArePrimary}
										style={{
											padding: "4px 8px",
											backgroundColor:
												primaryState.allArePrimary
													? "#95a5a6"
													: "#e74c3c",
											color: "white",
											border: "none",
											borderRadius: "4px",
											cursor: primaryState.allArePrimary
												? "not-allowed"
												: "pointer",
											fontSize: "10px",
										}}
									>
										{primaryState.allArePrimary
											? "All Primary ✓"
											: `Set All to Primary (${primaryState.primaryCount}/${primaryState.totalCount})`}
									</button>

									<button
										onClick={onSetAllToPermanent}
										disabled={primaryState.allArePermanent}
										style={{
											padding: "4px 8px",
											backgroundColor:
												primaryState.allArePermanent
													? "#95a5a6"
													: "#34495e",
											color: "white",
											border: "none",
											borderRadius: "4px",
											cursor: primaryState.allArePermanent
												? "not-allowed"
												: "pointer",
											fontSize: "10px",
										}}
									>
										{primaryState.allArePermanent
											? "All Permanent ✓"
											: `Set All to Permanent (${primaryState.primaryCount}/${primaryState.totalCount})`}
									</button>
								</div>
							</div>

							<div style={{ marginBottom: "2px" }}>
								<h4 style={{ color: "#2c3e50" }}>Selection</h4>
								<div
									style={{
										display: "flex",
										gap: "2px",
										alignItems: "center",
										flexWrap: "wrap",
									}}
								>
									<span style={{ color: "#2c3e50" }}>
										Selected:{" "}
										{selectedTeeth.length > 0
											? selectedTeeth.join(", ")
											: "None"}
									</span>
									{selectedTeeth.length > 0 && (
										<button
											onClick={onClearSelection}
											style={{
												padding: "4px 8px",
												backgroundColor: "#e74c3c",
												color: "white",
												border: "none",
												borderRadius: "4px",
												cursor: "pointer",
												fontSize: "10px",
											}}
										>
											Clear Selection
										</button>
									)}
								</div>
							</div>

							<div style={{ marginTop: "15px" }}>
								<ToothMovementControls
									toothChartData={data}
									onDataChange={onDataChange}
									selectedTeeth={selectedTeeth}
								/>
							</div>
						</div>
					</>
				);

			case ChartTool.ColorChanger:
				return (
					<>
						<div
							className="tooth-movement-controls"
							style={{
								padding: "20px",
								backgroundColor: "#f8f9fa",
								borderRadius: "8px",
								margin: "10px",
								border: "1px solid #dee2e6",
							}}
						>
							<div style={{ marginBottom: "2px" }}>
								<h4 style={{ color: "#2c3e50" }}>Set Color</h4>
								<div
									style={{
										display: "flex",
										gap: "5px",
										flexWrap: "wrap",
										marginBottom: "2px",
									}}
								>
									{predefinedColors.map((colorItem) => (
										<div
											key={colorItem.name}
											style={{ textAlign: "center" }}
										>
											<div
												style={{
													width: "20px",
													height: "20px",
													backgroundColor:
														colorItem.color,
													border:
														selectedColor ===
														colorItem.color
															? "3px solid #000"
															: "1px solid #ccc",
													cursor: "pointer",
													borderRadius: "4px",
												}}
												onClick={() =>
													onColorChange(
														colorItem.color
													)
												}
												title={colorItem.name}
											/>
											<small style={{ fontSize: "10px" }}>
												{colorItem.name}
											</small>
										</div>
									))}
								</div>
								<p
									style={{
										fontSize: "12px",
										color: "#7f8c8d",
										margin: "5px 0",
									}}
								>
									Click on any tooth to apply the selected
									color
								</p>
							</div>
						</div>
					</>
				);

			case ChartTool.Annotation:
				return (
					<>
						<div
							className="tooth-movement-controls"
							style={{
								padding: "20px",
								backgroundColor: "#f8f9fa",
								borderRadius: "8px",
								margin: "10px",
								border: "1px solid #dee2e6",
							}}
						>
							<AnnotationControls
								annotations={data.annotations}
								selectedAnnotationId={null}
								onSelectAnnotation={() => {}}
								onDeleteAnnotation={(annotationId) => {
									const updatedData = {
										...data,
										annotations: data.annotations.filter(
											(a) => a.id !== annotationId
										),
									};
									onDataChange(updatedData);
								}}
								onToggleAnnotationVisibility={(
									annotationId
								) => {
									const updatedData = {
										...data,
										annotations: data.annotations.map(
											(annotation) =>
												annotation.id === annotationId
													? {
															...annotation,
															isVisible:
																!annotation.isVisible,
													  }
													: annotation
										),
									};
									onDataChange(updatedData);
								}}
							/>
						</div>
					</>
				);

			default:
				return null;
		}
	};

	return (
		<div
			style={{
				padding: "2px",
				backgroundColor: "#f5f5f5",
				borderRadius: "8px",
				marginBottom: "20px",
				color: "#2c3e50",
				minHeight: "400px",
			}}
		>
			<div style={{ marginBottom: "15px" }}>
				<h3 style={{ color: "#2c3e50", margin: "0 0 10px 0" }}>
					Tooth Chart Controls
				</h3>

				<div
					style={{
						marginBottom: "15px",
						paddingBottom: "10px",
						borderBottom: "1px solid #ddd",
					}}
				>
					<h4 style={{ color: "#2c3e50", margin: "0 0 8px 0" }}>
						Tools
					</h4>
					<div
						style={{
							display: "flex",
							gap: "10px",
							flexWrap: "wrap",
						}}
					>
						<label style={{ cursor: "pointer" }}>
							<input
								type="radio"
								value={ChartTool.Pointer}
								checked={currentTool === ChartTool.Pointer}
								onChange={(e) =>
									onToolChange(e.target.value as ChartTool)
								}
								style={{ marginRight: "5px" }}
							/>
							Pointer
						</label>
						<label style={{ cursor: "pointer" }}>
							<input
								type="radio"
								value={ChartTool.ColorChanger}
								checked={currentTool === ChartTool.ColorChanger}
								onChange={(e) =>
									onToolChange(e.target.value as ChartTool)
								}
								style={{ marginRight: "5px" }}
							/>
							Change Color
						</label>
						<label style={{ cursor: "pointer" }}>
							<input
								type="radio"
								value={ChartTool.Annotation}
								checked={currentTool === ChartTool.Annotation}
								onChange={(e) =>
									onToolChange(e.target.value as ChartTool)
								}
								style={{ marginRight: "5px" }}
							/>
							Add Annotation
						</label>
					</div>
				</div>
			</div>

			<div style={{ minHeight: "300px" }}>{renderControlGroups()}</div>
		</div>
	);
};

export default ToothChartControls;
