import { useBlockProps, RichText, InspectorControls, PanelColorSettings } from '@wordpress/block-editor';
import { useEffect, useRef } from '@wordpress/element';
import { observeScaleText, scaleTextToContainer } from '../../utils/scale-text';

export default function Edit({ attributes, setAttributes }) {
	const { content, backgroundColor } = attributes;
	const containerRef = useRef(null);

	useEffect(() => {
		if (!containerRef.current) {
			return undefined;
		}
		return observeScaleText(containerRef.current);
	}, []);

	useEffect(() => {
		scaleTextToContainer(containerRef.current);
	}, [content, backgroundColor]);

	const blockProps = useBlockProps({
		className: 'fw-headline-banner',
		style: { backgroundColor },
		'data-scale-container': true,
	});

	return (
		<>
			<InspectorControls>
				<PanelColorSettings
					title="Background Color"
					colorSettings={[
						{
							value: backgroundColor,
							onChange: (value) => setAttributes({ backgroundColor: value || '#f0e8da' }),
							label: 'Background Color',
						},
					]}
				/>
			</InspectorControls>
			<div {...blockProps} ref={containerRef}>
				<RichText
					tagName="div"
					className="fw-headline-banner__text"
					data-scale-text
					value={content}
					onChange={(value) => setAttributes({ content: value })}
					placeholder="Add headline"
					allowedFormats={[]}
				/>
			</div>
		</>
	);
}
