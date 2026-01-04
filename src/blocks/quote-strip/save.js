import { useBlockProps, RichText } from '@wordpress/block-editor';

export default function save({ attributes }) {
	const { quote, attribution } = attributes;

	const blockProps = useBlockProps.save({
		className: 'fw-quote-strip',
		'data-scale-container': true,
	});

	return (
		<div {...blockProps}>
			<blockquote className="fw-quote-strip__blockquote" data-scale-text>
				<RichText.Content tagName="span" className="fw-quote-strip__quote" value={quote} />
				<span className="fw-quote-strip__separator" aria-hidden="true">—</span>
				<RichText.Content tagName="cite" className="fw-quote-strip__cite" value={attribution} />
			</blockquote>
		</div>
	);
}
