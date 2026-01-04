import { useBlockProps, RichText } from '@wordpress/block-editor';
import { useEffect, useRef } from '@wordpress/element';
import { observeScaleText, scaleTextToContainer } from '../../utils/scale-text';

export default function Edit({ attributes, setAttributes }) {
	const { quote, attribution } = attributes;
	const containerRef = useRef(null);

	useEffect(() => {
		if (!containerRef.current) {
			return undefined;
		}
		return observeScaleText(containerRef.current);
	}, []);

	useEffect(() => {
		scaleTextToContainer(containerRef.current);
	}, [quote, attribution]);

	const blockProps = useBlockProps({
		className: 'fw-quote-strip',
		'data-scale-container': true,
	});

	return (
		<div {...blockProps} ref={containerRef}>
			<blockquote className="fw-quote-strip__blockquote" data-scale-text>
				<RichText
					tagName="span"
					className="fw-quote-strip__quote"
					value={quote}
					onChange={(value) => setAttributes({ quote: value })}
					placeholder="Add quote"
					allowedFormats={[]}
				/>
				<span className="fw-quote-strip__separator" aria-hidden="true">—</span>
				<RichText
					tagName="cite"
					className="fw-quote-strip__cite"
					value={attribution}
					onChange={(value) => setAttributes({ attribution: value })}
					placeholder="Attribution"
					allowedFormats={[]}
				/>
			</blockquote>
		</div>
	);
}
