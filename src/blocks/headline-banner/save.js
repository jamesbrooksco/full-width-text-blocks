import { useBlockProps, RichText } from '@wordpress/block-editor';

export default function save({ attributes }) {
	const { content, backgroundColor } = attributes;

	const blockProps = useBlockProps.save({
		className: 'fw-headline-banner',
		style: { backgroundColor },
		'data-scale-container': true,
	});

	return (
		<div {...blockProps}>
			<RichText.Content
				tagName="div"
				className="fw-headline-banner__text"
				data-scale-text
				value={content}
			/>
		</div>
	);
}
