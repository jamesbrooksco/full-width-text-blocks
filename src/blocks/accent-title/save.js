import { useBlockProps, RichText } from '@wordpress/block-editor';

export default function save({ attributes }) {
	const { content } = attributes;

	const blockProps = useBlockProps.save({
		className: 'fw-accent-title',
		'data-scale-container': true,
	});

	return (
		<div {...blockProps}>
			<RichText.Content
				tagName="div"
				className="fw-accent-title__text"
				data-scale-text
				value={content}
			/>
		</div>
	);
}
