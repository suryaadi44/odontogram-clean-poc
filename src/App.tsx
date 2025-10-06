import { useState, useCallback } from "react";
import ToothChartUnified from "./components/ToothChartUnified";
import ToothChartControls from "./components/ToothChartControls";
import { ToothChartData, ChartTool, ToothSurface } from "./types/tooth";
import { ToothChartDataManager } from "./data/toothChartData";
import "./App.css";

function App() {
	const [toothChartData, setToothChartData] = useState<ToothChartData>(
		ToothChartDataManager.createDefaultToothChart()
	);
	const [currentTool, setCurrentTool] = useState<ChartTool>(
		ChartTool.Pointer
	);
	const [selectedColor, setSelectedColor] = useState<string>("#C41E3A");

	const handleToothClick = useCallback(
		(toothId: string) => {
			if (currentTool === ChartTool.Pointer) {
				const isSelected =
					toothChartData.selectedTeeth.includes(toothId);
				setToothChartData((prev) =>
					ToothChartDataManager.setToothSelected(
						prev,
						toothId,
						!isSelected
					)
				);
			} else if (currentTool === ChartTool.ColorChanger) {
				setToothChartData((prev) =>
					ToothChartDataManager.setToothColor(
						prev,
						toothId,
						selectedColor
					)
				);
			}
		},
		[currentTool, selectedColor, toothChartData.selectedTeeth]
	);

	const handleToothHover = useCallback((toothId: string | null) => {
		console.log("Hovering tooth:", toothId);
	}, []);

	const handleSetToothVisible = useCallback(
		(toothId: string, visible: boolean) => {
			setToothChartData((prev) =>
				ToothChartDataManager.setToothVisible(prev, toothId, visible)
			);
		},
		[]
	);

	const handleSetToothColor = useCallback(
		(toothId: string, color: string) => {
			setToothChartData((prev) =>
				ToothChartDataManager.setToothColor(prev, toothId, color)
			);
		},
		[]
	);

	const handleSetSurfaceColor = useCallback(
		(toothId: string, surface: string, color: string) => {
			setToothChartData((prev) =>
				ToothChartDataManager.setSurfaceColor(
					prev,
					toothId,
					surface,
					color
				)
			);
		},
		[]
	);

	const handleToggleExtraction = useCallback((toothId: string) => {
		setToothChartData((prev) => {
			const updatedTeeth = prev.teeth.map((tooth) =>
				tooth.toothID === toothId
					? { ...tooth, drawBigX: !tooth.drawBigX }
					: tooth
			);
			return { ...prev, teeth: updatedTeeth };
		});
	}, []);

	const handleToggleRCT = useCallback((toothId: string) => {
		setToothChartData((prev) => {
			const updatedTeeth = prev.teeth.map((tooth) =>
				tooth.toothID === toothId
					? { ...tooth, isRCT: !tooth.isRCT }
					: tooth
			);
			return { ...prev, teeth: updatedTeeth };
		});
	}, []);

	const handleToggleImplant = useCallback((toothId: string) => {
		setToothChartData((prev) => {
			const tooth = ToothChartDataManager.getTooth(prev, toothId);
			if (tooth) {
				const newImplantState = !tooth.isImplant;
				const updatedData = ToothChartDataManager.setToothImplant(
					prev,
					toothId,
					newImplantState
				);
				return updatedData;
			}
			return prev;
		});
	}, []);

	const handleToggleMissing = useCallback((toothId: string) => {
		setToothChartData((prev) => {
			const updatedTeeth = prev.teeth.map((tooth) =>
				tooth.toothID === toothId
					? { ...tooth, isVisible: !tooth.isVisible }
					: tooth
			);
			return { ...prev, teeth: updatedTeeth };
		});
	}, []);

	const handleClearSelection = useCallback(() => {
		setToothChartData((prev) => ({ ...prev, selectedTeeth: [] }));
	}, []);

	const handleSelectSurface = useCallback((surface: ToothSurface | null) => {
		setToothChartData((prev) => ({ ...prev, selectedSurface: surface }));
	}, []);

	const handleTogglePrimaryForSelected = useCallback(() => {
		setToothChartData((prev) =>
			ToothChartDataManager.togglePrimaryForSelected(prev)
		);
	}, []);

	const handleSetAllToPrimary = useCallback(() => {
		setToothChartData((prev) =>
			ToothChartDataManager.setAllToPrimary(prev)
		);
	}, []);

	const handleSetAllToPermanent = useCallback(() => {
		setToothChartData((prev) =>
			ToothChartDataManager.setAllToPermanent(prev)
		);
	}, []);

	return (
		<div className="App">
			<main
				style={{
					width: "100%",
					maxWidth: "95vw",
					margin: "0 auto",
					padding: "20px",
					display: "flex",
					flexDirection: "column",
					alignItems: "center",
				}}
			>
				<div
					style={{
						display: "flex",
						gap: "20px",
						marginBottom: "20px",
						flexWrap: "wrap",
					}}
				>
					<div style={{ flex: "1", minWidth: "300px" }}>
						<ToothChartControls
							data={toothChartData}
							currentTool={currentTool}
							selectedColor={selectedColor}
							selectedTeeth={toothChartData.selectedTeeth}
							onToolChange={setCurrentTool}
							onColorChange={setSelectedColor}
							onSetToothVisible={handleSetToothVisible}
							onSetToothColor={handleSetToothColor}
							onSetSurfaceColor={handleSetSurfaceColor}
							onToggleExtraction={handleToggleExtraction}
							onToggleRCT={handleToggleRCT}
							onToggleImplant={handleToggleImplant}
							onToggleMissing={handleToggleMissing}
							onClearSelection={handleClearSelection}
							onSelectSurface={handleSelectSurface}
							onTogglePrimaryForSelected={
								handleTogglePrimaryForSelected
							}
							onSetAllToPrimary={handleSetAllToPrimary}
							onSetAllToPermanent={handleSetAllToPermanent}
							onDataChange={setToothChartData}
						/>
					</div>
				</div>

				<ToothChartUnified
					data={toothChartData}
					onToothClick={handleToothClick}
					onToothHover={handleToothHover}
					currentTool={currentTool}
					onDataChange={setToothChartData}
				/>
			</main>
		</div>
	);
}

export default App;
