import { useBlockProps, RichText } from '@wordpress/block-editor';
import { useEffect, useRef } from '@wordpress/element';
import { observeScaleText, scaleTextToContainer } from '../../utils/scale-text';

export default function Edit({ attributes, setAttributes }) {
	const { content } = attributes;
	const containerRef = useRef(null);

	useEffect(() => {
		if (!containerRef.current) {
			return undefined;
		}
		return observeScaleText(containerRef.current);
	}, []);

	useEffect(() => {
		scaleTextToContainer(containerRef.current);
	}, [content]);

	const blockProps = useBlockProps({
		className: 'fw-accent-title',
		'data-scale-container': true,
	});

	return (
		<div {...blockProps} ref={containerRef}>
			<RichText
				tagName="div"
				className="fw-accent-title__text"
				data-scale-text
				value={content}
				onChange={(value) => setAttributes({ content: value })}
				placeholder="Add title"
				allowedFormats={[]}
			/>
		</div>
	);
}
