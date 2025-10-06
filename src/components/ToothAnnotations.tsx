import React from 'react';
import { Html } from '@react-three/drei';
import { ToothAnnotation } from '../types/annotation';

interface ToothAnnotationsProps {
	annotations: ToothAnnotation[];
	selectedAnnotationId: string | null;
	onAnnotationClick: (annotationId: string) => void;
	// cameraControlsRef: React.RefObject<{ setLookAt: (px: number, py: number, pz: number, tx: number, ty: number, tz: number, enableTransition?: boolean) => void }>;
}

const ToothAnnotations: React.FC<ToothAnnotationsProps> = ({
	annotations,
	selectedAnnotationId,
	onAnnotationClick,
}) => {

	const handleAnnotationClick = (annotation: ToothAnnotation) => {
		onAnnotationClick(annotation.id);
	};

	return (
		<>
			{annotations
				.filter(annotation => annotation.isVisible)
				.map((annotation, index) => (
					<Html
						key={annotation.id}
						position={annotation.position}
						sprite
					>
						<svg
							height="34"
							width="34"
							transform="translate(-16 -16)"
							style={{ cursor: 'pointer' }}
						>
							<circle
								cx="17"
								cy="17"
								r="16"
								stroke="white"
								strokeWidth="2"
								fill={
									selectedAnnotationId === annotation.id
										? "rgba(65, 105, 225, 0.8)"
										: "rgba(0, 0, 0, 0.66)"
								}
								onClick={() => handleAnnotationClick(annotation)}
							/>
							<text
								x="12"
								y="22"
								fill="white"
								fontSize={17}
								fontFamily="monospace"
								style={{ pointerEvents: 'none' }}
							>
								{index + 1}
							</text>
						</svg>
						{annotation.text && selectedAnnotationId === annotation.id && (
							<div
								className="annotationDescription"
								style={{
									position: 'absolute',
									top: '20px',
									left: '60%',
									transform: 'translateX(-10%)',
									backgroundColor: 'rgba(0, 0, 0, 0.9)',
									color: 'white',
									padding: '8px 12px',
									borderRadius: '4px',
									fontSize: '12px',
									maxWidth: '200px',
									whiteSpace: 'pre-wrap',
									pointerEvents: 'none',
									zIndex: 1000,
								}}
								dangerouslySetInnerHTML={{ __html: annotation.text }}
							/>
						)}
					</Html>
				))}
		</>
	);
};

export default ToothAnnotations;