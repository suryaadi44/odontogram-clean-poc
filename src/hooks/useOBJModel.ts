import { useLoader } from "@react-three/fiber";
import { OBJLoader } from "three/addons/loaders/OBJLoader.js";
import { useMemo } from "react";
import { Mesh, MeshStandardMaterial } from "three";

const blendColors = (color1: string, color2: string, ratio: number): string => {
	const hex1 = color1.replace("#", "");
	const hex2 = color2.replace("#", "");

	const r1 = parseInt(hex1.substr(0, 2), 16);
	const g1 = parseInt(hex1.substr(2, 2), 16);
	const b1 = parseInt(hex1.substr(4, 2), 16);

	const r2 = parseInt(hex2.substr(0, 2), 16);
	const g2 = parseInt(hex2.substr(2, 2), 16);
	const b2 = parseInt(hex2.substr(4, 2), 16);

	const r = Math.round(r1 * (1 - ratio) + r2 * ratio);
	const g = Math.round(g1 * (1 - ratio) + g2 * ratio);
	const b = Math.round(b1 * (1 - ratio) + b2 * ratio);

	return `#${r.toString(16).padStart(2, "0")}${g
		.toString(16)
		.padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
};

const adjustColorForCementum = (baseColor: string): string => {
	if (baseColor === "#FAFAF0") {
		return "#fff5e6";
	}

	return blendColors(baseColor, "#FFF8DC", 0.3);
};

const surfaceMap: { [key: string]: string[] } = {
	B: ["B"], // Buccal
	F: ["F"], // Facial
	L: ["L"], // Lingual
	M: ["M"], // Mesial
	D: ["D"], // Distal
	O: ["O"], // Occlusal
	I: ["I"], // Incisal
	V: ["V"], // Vestibular
	CEMENTUM: ["Cementum"], // Cementum
	ENAMEL: ["Enamel", "Enamel1", "Enamel2", "EnameliIF"], // Enamel
};

export const useOBJModel = (
	modelPath: string,
	baseColor: string = "#FAFAF0",
	surfaceColors: { [surface: string]: string } = {},
	hideCementum: boolean = false,
	isImplant: boolean = false,
	isSelected: boolean = false,
	isHovered: boolean = false,
	isSemiHide: boolean = false,
	darkBlendColor: string = "#000000ff"
) => {
	const obj = useLoader(OBJLoader, modelPath);

	const processedModel = useMemo(() => {
		const clonedObj = obj.clone();
		const hasSurfaceColors = Object.keys(surfaceColors).length > 0;

		clonedObj.traverse((child) => {
			if (child instanceof Mesh) {
				const meshName = child.name || "";
				let surfaceColor = baseColor;
				let isVisible = true;
				let hasSurfaceColor = false;

				// Check if this is a CEMENTUM surface and should be hidden
				if (hideCementum && meshName.endsWith(surfaceMap.CEMENTUM[0])) {
					isVisible = false;
				}

				// Only check for surface-specific colors if there are any surface colors defined
				if (hasSurfaceColors) {
					// Check for surface-specific colors
					for (const [surface, suffixes] of Object.entries(
						surfaceMap
					)) {
						if (
							suffixes.some((suffix) =>
								meshName.endsWith(suffix)
							) &&
							surfaceColors[surface]
						) {
							surfaceColor = surfaceColors[surface];
							hasSurfaceColor = true;
							break;
						}
					}
				}

				if (!hasSurfaceColors) {
					if (
						meshName.endsWith(surfaceMap.CEMENTUM[0]) &&
						isVisible
					) {
						surfaceColor = adjustColorForCementum(baseColor);
					} else {
						surfaceColor = baseColor;
					}
				} else if (!hasSurfaceColor) {
					if (
						meshName.endsWith(surfaceMap.CEMENTUM[0]) &&
						isVisible
					) {
						surfaceColor = adjustColorForCementum(baseColor);
					} else {
						surfaceColor = baseColor;
					}
				}

				if (isSelected) {
					surfaceColor = blendColors(surfaceColor, "#FFD700", 0.6);
				} else if (isHovered) {
					surfaceColor = blendColors(surfaceColor, "#ADD8E6", 0.4);
				}

				// material surface property
				let materialProps = {
					color: surfaceColor,
					roughness: 0.7,
					metalness: 0.1,
					transparent: !isVisible,
					opacity: isVisible ? 1 : 0,
				};
				if (isSemiHide) {
					materialProps = {
						color: blendColors(surfaceColor, darkBlendColor, 0.5),
						roughness: 0.7,
						metalness: 0.1,
						transparent: true,
						opacity: 0.5,
					};
				} else if (isImplant) {
					materialProps = {
						color: surfaceColor,
						roughness: 0.2,
						metalness: 0.8,
						transparent: !isVisible,
						opacity: isVisible ? 1 : 0,
					};
				}

				child.material = new MeshStandardMaterial(materialProps);
				child.visible = isVisible;
				child.castShadow = true;
				child.receiveShadow = true;
			}
		});

		return clonedObj;
	}, [
		obj,
		baseColor,
		surfaceColors,
		hideCementum,
		isImplant,
		isSelected,
		isHovered,
		isSemiHide,
		darkBlendColor,
	]);

	return processedModel;
};
