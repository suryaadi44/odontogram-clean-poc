import React, { useState, useEffect } from "react";
import { ToothChartData } from "../types/tooth";
import { ToothChartDataManager } from "../data/toothChartData";

interface ToothMovementControlsProps {
	toothChartData: ToothChartData;
	onDataChange: (data: ToothChartData) => void;
	selectedTeeth: string[];
}

const ToothMovementControls: React.FC<ToothMovementControlsProps> = ({
	toothChartData,
	onDataChange,
	selectedTeeth,
}) => {
	const [shiftValues, setShiftValues] = useState({
		shiftM: 0,
		shiftO: 0,
		shiftB: 0,
	});

	const [rotationValues, setRotationValues] = useState({
		rotate: 0,
		tipM: 0,
		tipB: 0,
	});

	useEffect(() => {
		if (selectedTeeth.length === 1) {
			const selectedTooth = ToothChartDataManager.getTooth(
				toothChartData,
				selectedTeeth[0]
			);
			if (selectedTooth) {
				setShiftValues({
					shiftM: selectedTooth.shiftM || 0,
					shiftO: selectedTooth.shiftO || 0,
					shiftB: selectedTooth.shiftB || 0,
				});
				setRotationValues({
					rotate: selectedTooth.rotate || 0,
					tipM: selectedTooth.tipM || 0,
					tipB: selectedTooth.tipB || 0,
				});
			}
		} else if (selectedTeeth.length === 0) {
			setShiftValues({ shiftM: 0, shiftO: 0, shiftB: 0 });
			setRotationValues({ rotate: 0, tipM: 0, tipB: 0 });
		}
	}, [selectedTeeth, toothChartData]);

	const handleShiftChange = (
		axis: "shiftM" | "shiftO" | "shiftB",
		value: number
	) => {
		const newValues = { ...shiftValues, [axis]: value };
		setShiftValues(newValues);

		if (selectedTeeth.length === 0) return;

		let updatedData = toothChartData;
		selectedTeeth.forEach((toothId) => {
			updatedData = ToothChartDataManager.setToothShift(
				updatedData,
				toothId,
				newValues.shiftM,
				newValues.shiftO,
				newValues.shiftB
			);
		});
		onDataChange(updatedData);
	};

	const handleRotationChange = (
		axis: "rotate" | "tipM" | "tipB",
		value: number
	) => {
		const newValues = { ...rotationValues, [axis]: value };
		setRotationValues(newValues);

		if (selectedTeeth.length === 0) return;

		let updatedData = toothChartData;
		selectedTeeth.forEach((toothId) => {
			updatedData = ToothChartDataManager.setToothRotation(
				updatedData,
				toothId,
				newValues.rotate,
				newValues.tipM,
				newValues.tipB
			);
		});
		onDataChange(updatedData);
	};

	const handleResetMovement = () => {
		if (selectedTeeth.length === 0) {
			alert("Please select a tooth first");
			return;
		}

		setShiftValues({ shiftM: 0, shiftO: 0, shiftB: 0 });
		setRotationValues({ rotate: 0, tipM: 0, tipB: 0 });

		let updatedData = toothChartData;
		selectedTeeth.forEach((toothId) => {
			updatedData = ToothChartDataManager.resetToothMovement(
				updatedData,
				toothId
			);
		});
		onDataChange(updatedData);
	};

	const handleApplyPreset = (presetName: string) => {
		if (selectedTeeth.length === 0) {
			alert("Please select a tooth first");
			return;
		}

		let presetShift = { shiftM: 0, shiftO: 0, shiftB: 0 };
		let presetRotation = { rotate: 0, tipM: 0, tipB: 0 };

		switch (presetName) {
			case "mesialDrift":
				presetShift = { shiftM: 2, shiftO: 0, shiftB: 0 };
				break;
			case "distalDrift":
				presetShift = { shiftM: -2, shiftO: 0, shiftB: 0 };
				break;
			case "supereruption":
				presetShift = { shiftM: 0, shiftO: 3, shiftB: 0 };
				break;
			case "intrusion":
				presetShift = { shiftM: 0, shiftO: -2, shiftB: 0 };
				break;
			case "mesialTip":
				presetRotation = { rotate: 0, tipM: 15, tipB: 0 };
				break;
			case "distalTip":
				presetRotation = { rotate: 0, tipM: -15, tipB: 0 };
				break;
			case "buccalTip":
				presetRotation = { rotate: 0, tipM: 0, tipB: 15 };
				break;
			case "lingualTip":
				presetRotation = { rotate: 0, tipM: 0, tipB: -15 };
				break;
			case "rotation":
				presetRotation = { rotate: 30, tipM: 0, tipB: 0 };
				break;
		}

		setShiftValues(presetShift);
		setRotationValues(presetRotation);

		let updatedData = toothChartData;
		selectedTeeth.forEach((toothId) => {
			updatedData = ToothChartDataManager.setToothShift(
				updatedData,
				toothId,
				presetShift.shiftM,
				presetShift.shiftO,
				presetShift.shiftB
			);
			updatedData = ToothChartDataManager.setToothRotation(
				updatedData,
				toothId,
				presetRotation.rotate,
				presetRotation.tipM,
				presetRotation.tipB
			);
		});
		onDataChange(updatedData);
	};

	return (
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
			<h3 style={{ color: "#2c3e50", marginBottom: "2px" }}>
				Tooth Movement & Rotation
			</h3>
			<div style={{ marginBottom: "2px" }}>
				<h4 style={{ color: "#34495e", marginBottom: "2px" }}>
					Movement (Shift) - Millimeters
				</h4>
				<div
					style={{
						display: "grid",
						gridTemplateColumns: "1fr 1fr 1fr",
						gap: "15px",
					}}
				>
					<div>
						<label
							style={{
								display: "block",
								marginBottom: "2px",
								fontWeight: "bold",
								color: "#2c3e50",
								fontSize: "12px",
							}}
						>
							Mesial/Distal (M): {shiftValues.shiftM}mm
						</label>
						<input
							type="range"
							min="-10"
							max="10"
							step="0.5"
							value={shiftValues.shiftM}
							onChange={(e) =>
								handleShiftChange(
									"shiftM",
									parseFloat(e.target.value)
								)
							}
							style={{ width: "100%", marginBottom: "2px" }}
						/>
						<input
							type="number"
							min="-10"
							max="10"
							step="0.1"
							value={shiftValues.shiftM}
							onChange={(e) =>
								handleShiftChange(
									"shiftM",
									parseFloat(e.target.value) || 0
								)
							}
							style={{
								width: "100%",
								padding: "4px",
								borderRadius: "4px",
								border: "1px solid #ccc",
							}}
						/>
						<small style={{ color: "#666", fontSize: "11px" }}>
							Positive = Mesial
						</small>
					</div>

					<div>
						<label
							style={{
								display: "block",
								marginBottom: "2px",
								fontWeight: "bold",
								color: "#2c3e50",
								fontSize: "12px",
							}}
						>
							Occlusal/Vertical (O): {shiftValues.shiftO}mm
						</label>
						<input
							type="range"
							min="-10"
							max="10"
							step="0.5"
							value={shiftValues.shiftO}
							onChange={(e) =>
								handleShiftChange(
									"shiftO",
									parseFloat(e.target.value)
								)
							}
							style={{ width: "100%", marginBottom: "2px" }}
						/>
						<input
							type="number"
							min="-10"
							max="10"
							step="0.1"
							value={shiftValues.shiftO}
							onChange={(e) =>
								handleShiftChange(
									"shiftO",
									parseFloat(e.target.value) || 0
								)
							}
							style={{
								width: "100%",
								padding: "4px",
								borderRadius: "4px",
								border: "1px solid #ccc",
							}}
						/>
						<small style={{ color: "#666", fontSize: "2px" }}>
							Positive = Supereruption
						</small>
					</div>

					<div>
						<label
							style={{
								display: "block",
								marginBottom: "5px",
								fontWeight: "bold",
								color: "#2c3e50",
								fontSize: "12px",
							}}
						>
							Buccal/Lingual (B): {shiftValues.shiftB}mm
						</label>
						<input
							type="range"
							min="-10"
							max="10"
							step="0.5"
							value={shiftValues.shiftB}
							onChange={(e) =>
								handleShiftChange(
									"shiftB",
									parseFloat(e.target.value)
								)
							}
							style={{ width: "100%", marginBottom: "2px" }}
						/>
						<input
							type="number"
							min="-10"
							max="10"
							step="0.1"
							value={shiftValues.shiftB}
							onChange={(e) =>
								handleShiftChange(
									"shiftB",
									parseFloat(e.target.value) || 0
								)
							}
							style={{
								width: "100%",
								padding: "4px",
								borderRadius: "4px",
								border: "1px solid #ccc",
							}}
						/>
						<small style={{ color: "#666", fontSize: "11px" }}>
							Positive = Buccal
						</small>
					</div>
				</div>
			</div>

			{/* Rotation Controls */}
			<div style={{ marginBottom: "2px" }}>
				<h4 style={{ color: "#34495e", marginBottom: "2px" }}>
					Rotation & Tipping - Degrees
				</h4>
				<div
					style={{
						display: "grid",
						gridTemplateColumns: "1fr 1fr 1fr",
						gap: "2px",
					}}
				>
					<div>
						<label
							style={{
								display: "block",
								marginBottom: "2px",
								fontWeight: "bold",
								color: "#2c3e50",
								fontSize: "12px",
							}}
						>
							Rotation (Y-axis): {rotationValues.rotate}°
						</label>
						<input
							type="range"
							min="-180"
							max="180"
							step="5"
							value={rotationValues.rotate}
							onChange={(e) =>
								handleRotationChange(
									"rotate",
									parseFloat(e.target.value)
								)
							}
							style={{ width: "100%", marginBottom: "2px" }}
						/>
						<input
							type="number"
							min="-180"
							max="180"
							step="1"
							value={rotationValues.rotate}
							onChange={(e) =>
								handleRotationChange(
									"rotate",
									parseFloat(e.target.value) || 0
								)
							}
							style={{
								width: "100%",
								padding: "4px",
								borderRadius: "4px",
								border: "1px solid #ccc",
							}}
						/>
						<small style={{ color: "#666", fontSize: "11px" }}>
							Positive = Clockwise
						</small>
					</div>

					<div>
						<label
							style={{
								display: "block",
								marginBottom: "2px2px",
								fontWeight: "bold",
								color: "#2c3e50",
								fontSize: "12px",
							}}
						>
							Mesial Tip (Z-axis): {rotationValues.tipM}°
						</label>
						<input
							type="range"
							min="-45"
							max="45"
							step="2.5"
							value={rotationValues.tipM}
							onChange={(e) =>
								handleRotationChange(
									"tipM",
									parseFloat(e.target.value)
								)
							}
							style={{ width: "100%", marginBottom: "5px" }}
						/>
						<input
							type="number"
							min="-45"
							max="45"
							step="1"
							value={rotationValues.tipM}
							onChange={(e) =>
								handleRotationChange(
									"tipM",
									parseFloat(e.target.value) || 0
								)
							}
							style={{
								width: "100%",
								padding: "4px",
								borderRadius: "4px",
								border: "1px solid #ccc",
							}}
						/>
						<small style={{ color: "#666", fontSize: "11px" }}>
							Positive = Mesial tip
						</small>
					</div>

					<div>
						<label
							style={{
								display: "block",
								marginBottom: "2px",
								fontWeight: "bold",
								color: "#2c3e50",
								fontSize: "12px",
							}}
						>
							Buccal Tip (X-axis): {rotationValues.tipB}°
						</label>
						<input
							type="range"
							min="-45"
							max="45"
							step="2.5"
							value={rotationValues.tipB}
							onChange={(e) =>
								handleRotationChange(
									"tipB",
									parseFloat(e.target.value)
								)
							}
							style={{ width: "100%", marginBottom: "2px" }}
						/>
						<input
							type="number"
							min="-45"
							max="45"
							step="1"
							value={rotationValues.tipB}
							onChange={(e) =>
								handleRotationChange(
									"tipB",
									parseFloat(e.target.value) || 0
								)
							}
							style={{
								width: "100%",
								padding: "4px",
								borderRadius: "4px",
								border: "1px solid #ccc",
							}}
						/>
						<small style={{ color: "#666", fontSize: "11px" }}>
							Positive = Buccal tip
						</small>
					</div>
				</div>
			</div>

			{/* Preset Buttons */}
			<div style={{ marginBottom: "2px" }}>
				<h4 style={{ color: "#34495e", marginBottom: "2px" }}>
					Quick Presets
				</h4>
				<div
					style={{
						display: "grid",
						gridTemplateColumns:
							"repeat(auto-fit, minmax(120px, 1fr))",
						gap: "2px",
					}}
				>
					{[
						{
							key: "mesialDrift",
							label: "Mesial Drift",
							color: "#3498db",
						},
						{
							key: "distalDrift",
							label: "Distal Drift",
							color: "#9b59b6",
						},
						{
							key: "supereruption",
							label: "Supereruption",
							color: "#e74c3c",
						},
						{
							key: "intrusion",
							label: "Intrusion",
							color: "#e67e22",
						},
						{
							key: "mesialTip",
							label: "Mesial Tip",
							color: "#27ae60",
						},
						{
							key: "distalTip",
							label: "Distal Tip",
							color: "#2ecc71",
						},
						{
							key: "buccalTip",
							label: "Buccal Tip",
							color: "#f39c12",
						},
						{
							key: "lingualTip",
							label: "Lingual Tip",
							color: "#f1c40f",
						},
						{
							key: "rotation",
							label: "Rotation",
							color: "#1abc9c",
						},
					].map((preset) => (
						<button
							key={preset.key}
							onClick={() => handleApplyPreset(preset.key)}
							disabled={selectedTeeth.length === 0}
							style={{
								padding: "2px 4px",
								backgroundColor:
									selectedTeeth.length > 0
										? preset.color
										: "#ccc",
								color: "white",
								border: "none",
								borderRadius: "4px",
								cursor:
									selectedTeeth.length > 0
										? "pointer"
										: "not-allowed",
								fontSize: "12px",
								fontWeight: "bold",
								transition: "all 0.3s ease",
							}}
						>
							{preset.label}
						</button>
					))}
				</div>
			</div>

			<div
				style={{
					display: "flex",
					gap: "2px",
					justifyContent: "center",
				}}
			>
				<button
					onClick={handleResetMovement}
					disabled={selectedTeeth.length === 0}
					style={{
						padding: "2px 4px",
						backgroundColor:
							selectedTeeth.length > 0 ? "#e74c3c" : "#ccc",
						color: "white",
						border: "none",
						borderRadius: "6px",
						cursor:
							selectedTeeth.length > 0
								? "pointer"
								: "not-allowed",
						fontWeight: "bold",
						transition: "all 0.3s ease",
					}}
				>
					Reset All Movement
				</button>
			</div>

			<div style={{ marginBottom: "15px" }}>
				{selectedTeeth.length === 0 && (
					<div
						style={{
							marginTop: "5px",
							fontSize: "12px",
							color: "#666",
						}}
					>
						<em>Select a tooth to enable movement controls</em>
					</div>
				)}
				{selectedTeeth.length === 1 && (
					<div
						style={{
							marginTop: "5px",
							fontSize: "12px",
							color: "#666",
						}}
					>
						<em>
							Controls show current values for tooth{" "}
							{selectedTeeth[0]}
						</em>
					</div>
				)}
				{selectedTeeth.length > 1 && (
					<div
						style={{
							marginTop: "5px",
							fontSize: "12px",
							color: "#666",
						}}
					>
						<em>Changes will be applied to all selected teeth</em>
					</div>
				)}
			</div>
		</div>
	);
};

export default ToothMovementControls;
