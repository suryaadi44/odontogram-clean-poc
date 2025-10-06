import React, { useMemo } from "react";
import { Vector3 } from "three";
import { Line } from "@react-three/drei";

interface LineSimple {
	points: Vector3[];
}

interface RCTLinesProps {
	toothID: string;
	color?: string;
	opacity?: number;
	visible?: boolean;
	needsFlip?: boolean;
}

const RCTLines: React.FC<RCTLinesProps> = ({
	toothID,
	color = "#FF0000",
	opacity = 0.8,
	visible = true,
	needsFlip = false,
}) => {
	const lines = useMemo(() => {
		if (!visible) return [];

		const getRctLines = (toothId: string): LineSimple[] => {
			const lines: LineSimple[] = [];

			const createLine = (...coords: number[][]): LineSimple => {
				const points = coords.map(coord => new Vector3(coord[0], coord[1], coord[2]));
				return { points };
			};

			if (toothId === "1") {
				lines.push(createLine(
					[-0.7, 9.6, 1.6],
					[0.6, 8, 1.6],
					[1.2, 5.8, 1.6],
					[0.8, 0, 0.9]
				));
				lines.push(createLine(
					[-1.8, 9.5, 1.6],
					[-1.6, 8, 1.6],
					[-1.6, 5.8, 1.6],
					[-0.9, 0, 0.9]
				));
			}

			if (toothId === "16") {
				lines.push(createLine(
					[0.7, 9.6, 1.6],
					[-0.6, 8, 1.6],
					[-1.2, 5.8, 1.6],
					[-0.8, 0, 0.9]
				));
				lines.push(createLine(
					[1.8, 9.5, 1.6],
					[1.6, 8, 1.6],
					[1.6, 5.8, 1.6],
					[0.9, 0, 0.9]
				));
			}

			if (toothId === "2") {
				lines.push(createLine(
					[0.3, 10.6, 3.4],
					[1.4, 8, 3.2],
					[1.7, 5, 1.9],
					[0.9, 0, 1]
				));
				lines.push(createLine(
					[-1.8, 10.5, 3.4],
					[-2, 7, 3.2],
					[-1.7, 4, 1.9],
					[-1, 0, 1.1]
				));
				lines.push(createLine(
					[-2, 11.5, -3.7],
					[-0.6, 6.3, -4],
					[0, 0, -2.3]
				));
			}

			if (toothId === "15") {
				lines.push(createLine(
					[-0.3, 10.6, 3.4],
					[-1.4, 8, 3.2],
					[-1.7, 5, 1.9],
					[-0.9, 0, 1]
				));
				lines.push(createLine(
					[1.8, 10.5, 3.4],
					[2, 7, 3.2],
					[1.7, 4, 1.9],
					[1, 0, 1.1]
				));
				lines.push(createLine(
					[2, 11.5, -3.7],
					[0.6, 6.3, -4],
					[0, 0, -2.3]
				));
			}

			if (toothId === "3") {
				lines.push(createLine(
					[1.4, 11.5, 3.4],
					[2.2, 9.4, 3.2],
					[2.4, 6.7, 3.2],
					[1.2, 0, 1.1]
				));
				lines.push(createLine(
					[-2.7, 11.5, 3.4],
					[-2.9, 9, 3.2],
					[-2.6, 5, 3.2],
					[-1.2, 0, 1.1]
				));
				lines.push(createLine(
					[0, 12.5, -4.3],
					[0, 9.4, -4.3],
					[0, 0, -2.2]
				));
			}

			if (toothId === "14") {
				lines.push(createLine(
					[-1.4, 11.5, 3.4],
					[-2.2, 9.4, 3.2],
					[-2.4, 6.7, 3.2],
					[-1.2, 0, 1.1]
				));
				lines.push(createLine(
					[2.7, 11.5, 3.4],
					[2.9, 9, 3.2],
					[2.6, 5, 3.2],
					[1.2, 0, 1.1]
				));
				lines.push(createLine(
					[0, 12.5, -4.3],
					[0, 9.4, -4.3],
					[0, 0, -2.2]
				));
			}

			if (toothId === "4") {
				lines.push(createLine(
					[0, 13.5, 1.2],
					[-0.2, 10, 0.6],
					[0, 0, 0]
				));
			}

			if (toothId === "13") {
				lines.push(createLine(
					[0, 13.5, 1.2],
					[0.2, 10, 0.6],
					[0, 0, 0]
				));
			}

			if (toothId === "5") {
				lines.push(createLine(
					[-1.1, 13.5, 1.6],
					[0, 6, 1.6],
					[0, 0, 1]
				));
			}

			if (toothId === "12") {
				lines.push(createLine(
					[1.1, 13.5, 1.6],
					[0, 6, 1.6],
					[0, 0, 1]
				));
			}

			if (toothId === "6") {
				lines.push(createLine(
					[-0.4, 16.5, 0],
					[0, 11, 0],
					[0, 0, 0]
				));
			}

			if (toothId === "11") {
				lines.push(createLine(
					[0.4, 16.5, 0],
					[0, 11, 0],
					[0, 0, 0]
				));
			}

			if (toothId === "7") {
				lines.push(createLine(
					[-0.8, 12.5, 0.6],
					[-0.3, 10, 0],
					[0, 0, 0]
				));
			}

			if (toothId === "10") {
				lines.push(createLine(
					[0.8, 12.5, 0.6],
					[0.3, 10, 0],
					[0, 0, 0]
				));
			}

			if (toothId === "8") {
				lines.push(createLine(
					[0, 12.6, 0],
					[0, 0, 0]
				));
			}

			if (toothId === "9") {
				lines.push(createLine(
					[0, 12.6, 0],
					[0, 0, 0]
				));
			}

			if (toothId === "25" || toothId === "26") {
				lines.push(createLine(
					[-0.5, -12, 0],
					[-0.2, -9, 0],
					[0, 0, 0]
				));
			}

			if (toothId === "24" || toothId === "23") {
				lines.push(createLine(
					[0.5, -12, 0],
					[0.2, -9, 0],
					[0, 0, 0]
				));
			}

			if (toothId === "27") {
				lines.push(createLine(
					[-0.5, -15.5, 0],
					[-0.1, -13, 0],
					[0, 0, 0]
				));
			}

			if (toothId === "22") {
				lines.push(createLine(
					[0.5, -15.5, 0],
					[0.1, -13, 0],
					[0, 0, 0]
				));
			}

			if (toothId === "28") {
				lines.push(createLine(
					[-0.2, -13.5, 0],
					[0, 0, 0]
				));
			}

			if (toothId === "21") {
				lines.push(createLine(
					[0.2, -13.5, 0],
					[0, 0, 0]
				));
			}

			if (toothId === "29") {
				lines.push(createLine(
					[-0.3, -14, 0],
					[0, -12, 0],
					[0, 0, 0]
				));
			}

			if (toothId === "20") {
				lines.push(createLine(
					[0.3, -14, 0],
					[0, -12, 0],
					[0, 0, 0]
				));
			}

			if (toothId === "30") {
				lines.push(createLine(
					[0.9, -13.5, 0],
					[2.2, -10, 0],
					[2.6, -7, 0],
					[1.7, 0, 0]
				));
				lines.push(createLine(
					[-4.3, -13.5, 0],
					[-4, -9, 0],
					[-3.3, -5, 0],
					[-1.7, 0, 0]
				));
			}

			if (toothId === "19") {
				lines.push(createLine(
					[-0.9, -13.5, 0],
					[-2.2, -10, 0],
					[-2.6, -7, 0],
					[-1.7, 0, 0]
				));
				lines.push(createLine(
					[4.3, -13.5, 0],
					[4, -9, 0],
					[3.3, -5, 0],
					[1.7, 0, 0]
				));
			}

			if (toothId === "31") {
				lines.push(createLine(
					[0, -12.5, 0],
					[1.8, -7.5, 0],
					[2.2, -4, 0],
					[1.7, 0, 0]
				));
				lines.push(createLine(
					[-3.4, -12.5, 0],
					[-3.4, -8, 0],
					[-3, -5, 0],
					[-1.7, 0, 0]
				));
			}

			if (toothId === "18") {
				lines.push(createLine(
					[0, -12.5, 0],
					[-1.8, -7.5, 0],
					[-2.2, -4, 0],
					[-1.7, 0, 0]
				));
				lines.push(createLine(
					[3.4, -12.5, 0],
					[3.4, -8, 0],
					[3, -5, 0],
					[1.7, 0, 0]
				));
			}

			if (toothId === "32") {
				lines.push(createLine(
					[-0.7, -10.5, 0],
					[0.8, -7.5, 0],
					[1.7, -4, 0],
					[1.6, 0, 0]
				));
				lines.push(createLine(
					[-3.2, -10.5, 0],
					[-3.4, -8, 0],
					[-3, -5, 0],
					[-1.7, 0, 0]
				));
			}

			if (toothId === "17") {
				lines.push(createLine(
					[0.7, -10.5, 0],
					[-0.8, -7.5, 0],
					[-1.7, -4, 0],
					[-1.6, 0, 0]
				));
				lines.push(createLine(
					[3.2, -10.5, 0],
					[3.4, -8, 0],
					[3, -5, 0],
					[1.7, 0, 0]
				));
			}

			if (toothId === "A") {
				lines.push(createLine(
					[-3.7, 10.4, 3.4],
					[-3.6, 7, 3.2],
					[-3.4, 6, 3.2],
					[-1.5, 0, 1.1]
				));
				lines.push(createLine(
					[3.1, 11.1, 3.4],
					[3.3, 9, 3.2],
					[3, 5, 3.2],
					[1.4, 0, 1.1]
				));
			}

			if (toothId === "J") {
				lines.push(createLine(
					[3.7, 10.4, 3.4],
					[3.6, 7, 3.2],
					[3.4, 6, 3.2],
					[1.5, 0, 1.1]
				));
				lines.push(createLine(
					[-3.1, 11.1, 3.4],
					[-3.3, 9, 3.2],
					[-3, 5, 3.2],
					[-1.4, 0, 1.1]
				));
			}

			if (toothId === "B") {
				lines.push(createLine(
					[-3.7, 9, 3.4],
					[-3.6, 7, 3.2],
					[-3.4, 6, 3.2],
					[-1.5, 0, 1.1]
				));
				lines.push(createLine(
					[3, 9.6, 3.4],
					[3.2, 8.8, 3.2],
					[2.9, 5, 3.2],
					[1.5, 0, 1.1]
				));
			}

			if (toothId === "I") {
				lines.push(createLine(
					[3.7, 9, 3.4],
					[3.6, 7, 3.2],
					[3.4, 6, 3.2],
					[1.5, 0, 1.1]
				));
				lines.push(createLine(
					[-3, 9.6, 3.4],
					[-3.2, 8.8, 3.2],
					[-2.9, 5, 3.2],
					[-1.5, 0, 1.1]
				));
			}

			if (toothId === "C" || toothId === "H") {
				lines.push(createLine(
					[0, 5.5, 0],
					[0, 3, 0],
					[0, 0, 0]
				));
			}

			if (toothId === "D" || toothId === "G") {
				lines.push(createLine(
					[0, 6.3, 0],
					[0, 3, 0],
					[0, 0, 0]
				));
			}

			if (toothId === "E" || toothId === "F") {
				lines.push(createLine(
					[0, 5, 0],
					[0, 3, 0],
					[0, 0, 0]
				));
			}

			if (toothId === "P" || toothId === "Q" || toothId === "O" || toothId === "N") {
				lines.push(createLine(
					[0, -6.5, 0],
					[0, -3, 0],
					[0, 0, 0]
				));
			}

			if (toothId === "R" || toothId === "M") {
				lines.push(createLine(
					[0, -4.8, 0],
					[0, -4.5, 0],
					[0, 0, 0]
				));
			}

			if (toothId === "S") {
				lines.push(createLine(
					[-3.7, -8.8, 3.4],
					[-3.6, -7, 3.2],
					[-3.4, -6, 3.2],
					[-1.5, 0, 1.1]
				));
				lines.push(createLine(
					[3.2, -9.4, 3.4],
					[3.3, -7.5, 3.2],
					[3, -5, 3.2],
					[1.4, 0, 1.1]
				));
			}

			if (toothId === "L") {
				lines.push(createLine(
					[3.7, -8.8, 3.4],
					[3.6, -7, 3.2],
					[3.4, -6, 3.2],
					[1.5, 0, 1.1]
				));
				lines.push(createLine(
					[-3.2, -9.4, 3.4],
					[-3.3, -7.5, 3.2],
					[-3, -5, 3.2],
					[-1.4, 0, 1.1]
				));
			}

			if (toothId === "T") {
				lines.push(createLine(
					[4.5, -10.8, 3.4],
					[4, -7, 3.2],
					[3.5, -6, 3.2],
					[1.5, 0, 1.1]
				));
				lines.push(createLine(
					[-5.1, -10.9, 3.4],
					[-4.5, -9, 3.2],
					[-3.5, -5, 3.2],
					[-1.4, 0, 1.1]
				));
			}

			if (toothId === "K") {
				lines.push(createLine(
					[-4.5, -10.8, 3.4],
					[-4, -7, 3.2],
					[-3.5, -6, 3.2],
					[-1.5, 0, 1.1]
				));
				lines.push(createLine(
					[5.1, -10.9, 3.4],
					[4.5, -9, 3.2],
					[3.5, -5, 3.2],
					[1.4, 0, 1.1]
				));
			}

			return lines;
		};

		return getRctLines(toothID);
	}, [toothID, visible]);

	if (!visible || lines.length === 0) {
		return null;
	}

	return (
		<group scale={needsFlip ? [-1, 1, 1] : [1, 1, 1]}>
			{lines.map((line, index) => (
				<Line
					key={index}
					points={line.points}
					color={color}
					transparent
					opacity={opacity}
					lineWidth={3}
					depthTest={false}
				/>
			))}
		</group>
	);
};

export default RCTLines;