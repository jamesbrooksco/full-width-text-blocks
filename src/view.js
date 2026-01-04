import { observeScaleText } from './utils/scale-text';

const initScale = () => {
	document.querySelectorAll('[data-scale-container]').forEach((container) => {
		observeScaleText(container);
	});
};

if (document.readyState === 'loading') {
	document.addEventListener('DOMContentLoaded', initScale);
} else {
	initScale();
}
