import { useBlockProps, RichText, InspectorControls } from '@wordpress/block-editor';
import { RangeControl } from '@wordpress/components';
import { useEffect, useRef } from '@wordpress/element';
import { observeScaleText, scaleTextToContainer } from '../../utils/scale-text';

export default function Edit({ attributes, setAttributes }) {
	const { content, speed } = attributes;
	const containerRef = useRef(null);

	useEffect(() => {
		if (!containerRef.current) {
			return undefined;
		}
		return observeScaleText(containerRef.current);
	}, []);

	useEffect(() => {
		scaleTextToContainer(containerRef.current);
	}, [content, speed]);

	const blockProps = useBlockProps({
		className: 'fw-marquee',
		'data-scale-container': true,
	});

	return (
		<>
			<InspectorControls>
				<RangeControl
					label="Scroll Speed (seconds)"
					min={4}
					max={30}
					value={speed}
					onChange={(value) => setAttributes({ speed: value || 12 })}
				/>
			</InspectorControls>
			<div {...blockProps} ref={containerRef}>
				<div className="fw-marquee__scale" data-scale-text>
					<RichText
						tagName="div"
						className="fw-marquee__track"
						style={{ '--fw-marquee-duration': `${speed}s` }}
						value={content}
						onChange={(value) => setAttributes({ content: value })}
						placeholder="Add marquee text"
						allowedFormats={[]}
					/>
				</div>
			</div>
		</>
	);
}
