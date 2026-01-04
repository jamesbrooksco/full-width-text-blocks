export const scaleTextToContainer = (container) => {
	if (!container) {
		return;
	}

	const text = container.querySelector('[data-scale-text]');
	if (!text) {
		return;
	}

	text.style.transform = 'scaleX(1)';
	text.style.transformOrigin = 'left center';

	const containerWidth = container.clientWidth;
	const textWidth = text.scrollWidth;

	if (!containerWidth || !textWidth) {
		return;
	}

	const scale = containerWidth / textWidth;
	text.style.transform = `scaleX(${scale})`;
	text.dataset.scale = scale.toFixed(4);
};

export const observeScaleText = (container) => {
	if (!container) {
		return () => {};
	}

	const handle = () => scaleTextToContainer(container);
	const resizeObserver = new ResizeObserver(handle);
	resizeObserver.observe(container);

	const text = container.querySelector('[data-scale-text]');
	if (text) {
		resizeObserver.observe(text);
	}

	window.addEventListener('resize', handle);
	requestAnimationFrame(handle);

	return () => {
		resizeObserver.disconnect();
		window.removeEventListener('resize', handle);
	};
};
