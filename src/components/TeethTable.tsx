import React, { useState, useMemo } from "react";
import { ToothChartData, ToothGraphic } from "../types/tooth";
import { ToothAnnotation } from "../types/annotation";
import { ToothUtils } from "../utils/toothUtils";

interface TeethTableProps {
	data: ToothChartData;
	onToothSelect: (toothId: string, isSelected: boolean) => void;
	onToothUpdate: (toothId: string, updates: Partial<ToothGraphic>) => void;
	onTogglePrimary: (toothId: string) => void;
}

const TeethTable: React.FC<TeethTableProps> = ({
	data,
	onToothSelect,
	onToothUpdate,
	onTogglePrimary,
}) => {
	const [sortField, setSortField] = useState<keyof ToothGraphic>("toothID");
	const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
	const [filter, setFilter] = useState("");

	const handleSort = (field: keyof ToothGraphic) => {
		if (sortField === field) {
			setSortDirection(sortDirection === "asc" ? "desc" : "asc");
		} else {
			setSortField(field);
			setSortDirection("asc");
		}
	};

	const getToothSortOrder = (toothId: string): number => {
		// Create a custom sort order that follows dental numbering
		if (ToothUtils.isPermanent(toothId)) {
			return parseInt(toothId);
		} else if (ToothUtils.isPrimary(toothId)) {
			// Primary teeth order: A-J (maxillary), K-T (mandibular)
			const primaryOrder: { [key: string]: number } = {
				A: 100,
				B: 101,
				C: 102,
				D: 103,
				E: 104,
				F: 105,
				G: 106,
				H: 107,
				I: 108,
				J: 109,
				K: 110,
				L: 111,
				M: 112,
				N: 113,
				O: 114,
				P: 115,
				Q: 116,
				R: 117,
				S: 118,
				T: 119,
			};
			return primaryOrder[toothId] || 999;
		}
		return 999;
	};

	const filteredAndSortedTeeth = useMemo(() => {
		const filtered = data.teeth.filter((tooth) =>
			tooth.toothID.toLowerCase().includes(filter.toLowerCase())
		);

		filtered.sort((a, b) => {
			if (sortField === "toothID") {
				// Use dental numbering order
				const aOrder = getToothSortOrder(a.toothID);
				const bOrder = getToothSortOrder(b.toothID);
				const result = aOrder - bOrder;
				return sortDirection === "asc" ? result : -result;
			} else {
				// Original sorting logic for other fields
				const aValue = a[sortField];
				const bValue = b[sortField];

				if (typeof aValue === "string" && typeof bValue === "string") {
					const result = aValue.localeCompare(bValue);
					return sortDirection === "asc" ? result : -result;
				}

				if (typeof aValue === "number" && typeof bValue === "number") {
					const result = aValue - bValue;
					return sortDirection === "asc" ? result : -result;
				}

				if (
					typeof aValue === "boolean" &&
					typeof bValue === "boolean"
				) {
					const result = aValue === bValue ? 0 : aValue ? 1 : -1;
					return sortDirection === "asc" ? result : -result;
				}

				return 0;
			}
		});

		return filtered;
	}, [data.teeth, filter, sortField, sortDirection]);

	const getToothAnnotations = (toothId: string): ToothAnnotation[] => {
		return data.annotations.filter(
			(annotation) => annotation.toothId === toothId
		);
	};

	const formatSurfaceColors = (surfaceColors: {
		[surface: string]: string;
	}) => {
		return Object.entries(surfaceColors)
			.map(([surface, color]) => `${surface}: ${color}`)
			.join(", ");
	};

	const SortableHeader: React.FC<{
		field: keyof ToothGraphic;
		children: React.ReactNode;
	}> = ({ field, children }) => (
		<th
			onClick={() => handleSort(field)}
			style={{
				cursor: "pointer",
				padding: "8px 12px",
				backgroundColor: "#f8f9fa",
				borderBottom: "2px solid #dee2e6",
				textAlign: "left",
				fontSize: "14px",
				fontWeight: "600",
				color: "#495057",
				userSelect: "none",
				position: "relative",
			}}
		>
			{children}
			{sortField === field && (
				<span style={{ marginLeft: "4px" }}>
					{sortDirection === "asc" ? "↑" : "↓"}
				</span>
			)}
		</th>
	);

	return (
		<div style={{ marginTop: "20px", padding: "20px" }}>
			<h3 style={{ marginBottom: "16px", color: "#2c3e50" }}>
				Teeth Data Table
			</h3>

			<div style={{ marginBottom: "16px" }}>
				<input
					type="text"
					placeholder="Filter by tooth ID..."
					value={filter}
					onChange={(e) => setFilter(e.target.value)}
					style={{
						padding: "8px 12px",
						border: "1px solid #ced4da",
						borderRadius: "4px",
						fontSize: "14px",
						width: "200px",
					}}
				/>
			</div>

			<div
				style={{
					overflowX: "auto",
					border: "1px solid #dee2e6",
					borderRadius: "8px",
				}}
			>
				<table
					style={{
						width: "100%",
						borderCollapse: "collapse",
						fontSize: "12px",
					}}
				>
					<thead>
						<tr>
							<th
								style={{
									padding: "8px 12px",
									backgroundColor: "#f8f9fa",
									borderBottom: "2px solid #dee2e6",
									textAlign: "center",
									width: "50px",
								}}
							>
								No.
							</th>
							<th
								style={{
									padding: "8px 12px",
									backgroundColor: "#f8f9fa",
									borderBottom: "2px solid #dee2e6",
									textAlign: "center",
								}}
							>
								Select
							</th>
							<SortableHeader field="toothID">
								Tooth ID
							</SortableHeader>
							<SortableHeader field="isVisible">
								Visible
							</SortableHeader>
							<SortableHeader field="isImplant">
								Implant
							</SortableHeader>
							<SortableHeader field="isRCT">RCT</SortableHeader>
							<SortableHeader field="drawBigX">
								Extracted
							</SortableHeader>
							<th
								style={{
									padding: "8px 12px",
									backgroundColor: "#f8f9fa",
									borderBottom: "2px solid #dee2e6",
									textAlign: "left",
								}}
							>
								Surface Colors
							</th>
							<SortableHeader field="isPrimary">
								Primary
							</SortableHeader>
							<SortableHeader field="isPrimaryCounterpartActive">
								Primary Active
							</SortableHeader>
							<SortableHeader field="shiftM">
								Shift M
							</SortableHeader>
							<SortableHeader field="shiftO">
								Shift O
							</SortableHeader>
							<SortableHeader field="shiftB">
								Shift B
							</SortableHeader>
							<SortableHeader field="rotate">
								Rotate
							</SortableHeader>
							<SortableHeader field="tipM">Tip M</SortableHeader>
							<SortableHeader field="tipB">Tip B</SortableHeader>
							<th
								style={{
									padding: "8px 12px",
									backgroundColor: "#f8f9fa",
									borderBottom: "2px solid #dee2e6",
									textAlign: "left",
								}}
							>
								Annotations
							</th>
						</tr>
					</thead>
					<tbody>
						{filteredAndSortedTeeth.map((tooth, index) => {
							const isSelected = data.selectedTeeth.includes(
								tooth.toothID
							);
							const annotations = getToothAnnotations(
								tooth.toothID
							);

							return (
								<tr
									key={tooth.toothID}
									style={{
										backgroundColor: isSelected
											? "#e3f2fd"
											: index % 2 === 0
											? "#ffffff"
											: "#f8f9fa",
										borderBottom: "1px solid #dee2e6",
									}}
								>
									<td
										style={{
											padding: "8px 12px",
											textAlign: "center",
											fontWeight: "600",
											color: "#6c757d",
										}}
									>
										{index + 1}
									</td>
									<td
										style={{
											padding: "8px 12px",
											textAlign: "center",
										}}
									>
										<input
											type="checkbox"
											checked={isSelected}
											onChange={(e) =>
												onToothSelect(
													tooth.toothID,
													e.target.checked
												)
											}
											style={{ cursor: "pointer" }}
										/>
									</td>
									<td
										style={{
											padding: "8px 12px",
											fontWeight: "600",
										}}
									>
										{tooth.toothID}
									</td>
									<td
										style={{
											padding: "8px 12px",
											textAlign: "center",
										}}
									>
										<input
											type="checkbox"
											checked={tooth.isVisible}
											onChange={(e) =>
												onToothUpdate(tooth.toothID, {
													isVisible: e.target.checked,
												})
											}
											style={{ cursor: "pointer" }}
                                            disabled={tooth.isPrimary}
										/>
									</td>
									<td
										style={{
											padding: "8px 12px",
											textAlign: "center",
										}}
									>
										<input
											type="checkbox"
											checked={tooth.isImplant}
											onChange={(e) =>
												onToothUpdate(tooth.toothID, {
													isImplant: e.target.checked,
												})
											}
											style={{ cursor: "pointer" }}
										/>
									</td>
									<td
										style={{
											padding: "8px 12px",
											textAlign: "center",
										}}
									>
										<input
											type="checkbox"
											checked={tooth.isRCT}
											onChange={(e) =>
												onToothUpdate(tooth.toothID, {
													isRCT: e.target.checked,
												})
											}
											style={{ cursor: "pointer" }}
										/>
									</td>
									<td
										style={{
											padding: "8px 12px",
											textAlign: "center",
										}}
									>
										<input
											type="checkbox"
											checked={tooth.drawBigX}
											onChange={(e) =>
												onToothUpdate(tooth.toothID, {
													drawBigX: e.target.checked,
												})
											}
											style={{ cursor: "pointer" }}
										/>
									</td>
									<td
										style={{
											padding: "8px 12px",
											fontSize: "10px",
											maxWidth: "150px",
										}}
									>
										<div
											style={{
												overflow: "hidden",
												textOverflow: "ellipsis",
											}}
										>
											{formatSurfaceColors(
												tooth.surfaceColors
											)}
										</div>
									</td>
									<td
										style={{
											padding: "8px 12px",
											textAlign: "center",
										}}
									>
										<input
											type="checkbox"
											checked={tooth.isPrimary}
											style={{ cursor: "pointer" }}
											disabled
										/>
									</td>
									<td
										style={{
											padding: "8px 12px",
											textAlign: "center",
										}}
									>
										<input
											type="checkbox"
											checked={
												tooth.isPrimaryCounterpartActive
											}
											onChange={() =>
												onTogglePrimary(tooth.toothID)
											}
											style={{ cursor: "pointer" }}
											disabled={ToothUtils.isPrimary(
												tooth.toothID
											)}
										/>
									</td>
									<td style={{ padding: "8px 12px" }}>
										<input
											type="number"
											value={tooth.shiftM}
											onChange={(e) =>
												onToothUpdate(tooth.toothID, {
													shiftM:
														parseFloat(
															e.target.value
														) || 0,
												})
											}
											style={{
												width: "60px",
												padding: "2px 4px",
												border: "1px solid #ced4da",
												borderRadius: "2px",
												fontSize: "11px",
											}}
											step="0.1"
										/>
									</td>
									<td style={{ padding: "8px 12px" }}>
										<input
											type="number"
											value={tooth.shiftO}
											onChange={(e) =>
												onToothUpdate(tooth.toothID, {
													shiftO:
														parseFloat(
															e.target.value
														) || 0,
												})
											}
											style={{
												width: "60px",
												padding: "2px 4px",
												border: "1px solid #ced4da",
												borderRadius: "2px",
												fontSize: "11px",
											}}
											step="0.1"
										/>
									</td>
									<td style={{ padding: "8px 12px" }}>
										<input
											type="number"
											value={tooth.shiftB}
											onChange={(e) =>
												onToothUpdate(tooth.toothID, {
													shiftB:
														parseFloat(
															e.target.value
														) || 0,
												})
											}
											style={{
												width: "60px",
												padding: "2px 4px",
												border: "1px solid #ced4da",
												borderRadius: "2px",
												fontSize: "11px",
											}}
											step="0.1"
										/>
									</td>
									<td style={{ padding: "8px 12px" }}>
										<input
											type="number"
											value={tooth.rotate}
											onChange={(e) =>
												onToothUpdate(tooth.toothID, {
													rotate:
														parseFloat(
															e.target.value
														) || 0,
												})
											}
											style={{
												width: "60px",
												padding: "2px 4px",
												border: "1px solid #ced4da",
												borderRadius: "2px",
												fontSize: "11px",
											}}
											step="0.1"
										/>
									</td>
									<td style={{ padding: "8px 12px" }}>
										<input
											type="number"
											value={tooth.tipM}
											onChange={(e) =>
												onToothUpdate(tooth.toothID, {
													tipM:
														parseFloat(
															e.target.value
														) || 0,
												})
											}
											style={{
												width: "60px",
												padding: "2px 4px",
												border: "1px solid #ced4da",
												borderRadius: "2px",
												fontSize: "11px",
											}}
											step="0.1"
										/>
									</td>
									<td style={{ padding: "8px 12px" }}>
										<input
											type="number"
											value={tooth.tipB}
											onChange={(e) =>
												onToothUpdate(tooth.toothID, {
													tipB:
														parseFloat(
															e.target.value
														) || 0,
												})
											}
											style={{
												width: "60px",
												padding: "2px 4px",
												border: "1px solid #ced4da",
												borderRadius: "2px",
												fontSize: "11px",
											}}
											step="0.1"
										/>
									</td>
									<td
										style={{
											padding: "8px 12px",
											maxWidth: "200px",
										}}
									>
										<div style={{ fontSize: "10px" }}>
											{annotations.length > 0 ? (
												<div>
													{annotations.map(
														(annotation) => (
															<div
																key={
																	annotation.id
																}
																style={{
																	marginBottom:
																		"2px",
																	padding:
																		"2px 4px",
																	backgroundColor:
																		"#e9ecef",
																	borderRadius:
																		"2px",
																	border: "1px solid #ced4da",
																}}
																title={
																	annotation.text
																}
															>
																<strong>
																	{
																		annotation.viewType
																	}
																	:
																</strong>{" "}
																{annotation.text.substring(
																	0,
																	30
																)}
																{annotation.text
																	.length > 30
																	? "..."
																	: ""}
															</div>
														)
													)}
												</div>
											) : (
												<span
													style={{
														color: "#6c757d",
														fontStyle: "italic",
													}}
												>
													No annotations
												</span>
											)}
										</div>
									</td>
								</tr>
							);
						})}
					</tbody>
				</table>
			</div>

			<div
				style={{
					marginTop: "12px",
					fontSize: "14px",
					color: "#6c757d",
				}}
			>
				Showing {filteredAndSortedTeeth.length} of {data.teeth.length}{" "}
				teeth
			</div>
		</div>
	);
};

export default TeethTable;
