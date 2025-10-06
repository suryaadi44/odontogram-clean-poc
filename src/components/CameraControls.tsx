import React, { useRef, useCallback } from "react";
import { useThree, useFrame } from "@react-three/fiber";
import { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { OrbitControls } from "@react-three/drei";
import { Vector3 } from "three";

interface ChartViewControlsProps {
	enableRotation: boolean;
	enablePan: boolean;
	enableZoom: boolean;
}

interface ChartViewControlsHandle {
	resetCamera: () => void;
	// setLookAt: (
	// 	px: number,
	// 	py: number,
	// 	pz: number,
	// 	tx: number,
	// 	ty: number,
	// 	tz: number,
	// 	enableTransition?: boolean
	// ) => void;
}

const ChartViewControls = React.forwardRef<
	ChartViewControlsHandle,
	ChartViewControlsProps
>(({ enableRotation, enablePan, enableZoom }, ref) => {
	const controlsRef = useRef<OrbitControlsImpl>(null);
	const { camera } = useThree();

	const initialPosition = useRef(new Vector3(0, 0, 300));
	const initialTarget = useRef(new Vector3(0, 0, 0));

	const resetCamera = useCallback(() => {
		if (controlsRef.current) {
			camera.position.copy(initialPosition.current);
			controlsRef.current.target.copy(initialTarget.current);

			controlsRef.current.update();
		}
	}, [camera]);

	// const setLookAt = useCallback((px: number, py: number, pz: number, tx: number, ty: number, tz: number, enableTransition?: boolean) => {
	// 	if (controlsRef.current) {
	// 		if (enableTransition) {
	// 			camera.position.set(px, py, pz);
	// 			controlsRef.current.target.set(tx, ty, tz);
	// 		} else {
	// 			camera.position.set(px, py, pz);
	// 			controlsRef.current.target.set(tx, ty, tz);
	// 		}
	// 		controlsRef.current.update();
	// 	}
	// }, [camera]);

	React.useImperativeHandle(
		ref,
		() => ({
			resetCamera,
			// setLookAt,
		}),
		// [resetCamera, setLookAt]
		[resetCamera]
	);

	useFrame(() => {
		if (controlsRef.current) {
			controlsRef.current.update();
		}
	});

	return (
		<OrbitControls
			ref={controlsRef}
			enablePan={enablePan}
			enableZoom={enableZoom}
			enableRotate={enableRotation}
			maxDistance={500}
			minDistance={50}
			target={[0, 0, 0]}
			panSpeed={0.8}
			rotateSpeed={0.5}
			zoomSpeed={0.8}
			dampingFactor={0.05}
			enableDamping={true}
		/>
	);
});

ChartViewControls.displayName = "ChartViewControls";

export default ChartViewControls;
export type { ChartViewControlsHandle };
