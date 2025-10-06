import React, { useState } from "react";
import { ToothAnnotation } from "../types/annotation";

interface AnnotationCreateDialogProps {
	isOpen: boolean;
	toothId: string;
	position: [number, number, number];
	viewType: "top" | "face";
	onSave: (annotation: Omit<ToothAnnotation, "id" | "createdAt">) => void;
	onCancel: () => void;
}

const AnnotationCreateDialog: React.FC<AnnotationCreateDialogProps> = ({
	isOpen,
	toothId,
	position,
	viewType,
	onSave,
	onCancel,
}) => {
	const [text, setText] = useState("");

	const handleSave = () => {
		if (text.trim()) {
			onSave({
				toothId,
				text: text.trim(),
				position,
				viewType,
				isVisible: true,
			});
			setText("");
		}
	};

	const handleCancel = () => {
		setText("");
		onCancel();
	};

	if (!isOpen) return null;

	return (
		<div
			style={{
				position: "fixed",
				top: 0,
				left: 0,
				right: 0,
				bottom: 0,
				backgroundColor: "rgba(0, 0, 0, 0.5)",
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				zIndex: 2000,
			}}
			onClick={handleCancel}
		>
			<div
				style={{
					backgroundColor: "white",
					padding: "24px",
					borderRadius: "8px",
					width: "400px",
					maxWidth: "90vw",
					boxShadow: "0 4px 12px rgba(0, 0, 0, 0.3)",
				}}
				onClick={(e) => e.stopPropagation()}
			>
				<h3 style={{ margin: "0 0 16px 0", color: "#333" }}>
					Add Annotation to Tooth {toothId}
				</h3>

				<div style={{ marginBottom: "16px" }}>
					<label
						style={{
							display: "block",
							marginBottom: "4px",
							fontWeight: "bold",
							color: "#555",
						}}
					>
						Title *
					</label>
					<textarea
						value={text}
						onChange={(e) => setText(e.target.value)}
						placeholder="Enter annotation title"
						rows={3}
						style={{
							width: "100%",
							padding: "8px",
							border: "1px solid #ddd",
							borderRadius: "4px",
							fontSize: "12px",
						}}
						autoFocus
					/>
				</div>

				<div
					style={{
						display: "flex",
						gap: "12px",
						justifyContent: "flex-end",
					}}
				>
					<button
						onClick={handleCancel}
						style={{
							padding: "8px 16px",
							backgroundColor: "#f5f5f5",
							border: "1px solid #ddd",
							borderRadius: "4px",
							cursor: "pointer",
							fontSize: "14px",
						}}
					>
						Cancel
					</button>
					<button
						onClick={handleSave}
						disabled={!text.trim()}
						style={{
							padding: "8px 16px",
							backgroundColor: text.trim() ? "#007acc" : "#ccc",
							color: "white",
							border: "none",
							borderRadius: "4px",
							cursor: text.trim() ? "pointer" : "not-allowed",
							fontSize: "14px",
						}}
					>
						Add Annotation
					</button>
				</div>
			</div>
		</div>
	);
};

export default AnnotationCreateDialog;
