import { useBlockProps, RichText } from '@wordpress/block-editor';

export default function save({ attributes }) {
	const { content, speed } = attributes;

	const blockProps = useBlockProps.save({
		className: 'fw-marquee',
		'data-scale-container': true,
	});

	return (
		<div {...blockProps}>
			<div className="fw-marquee__scale" data-scale-text>
				<RichText.Content
					tagName="div"
					className="fw-marquee__track"
					style={{ '--fw-marquee-duration': `${speed}s` }}
					value={content}
				/>
			</div>
		</div>
	);
}
