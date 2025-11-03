import { createFileRoute } from '@tanstack/react-router';
import { useEffect } from 'react';

function GridMaker() {
	useEffect(() => {
		const canvas = document.getElementById('gridCanvas') as HTMLCanvasElement | null;

		if (!canvas) {
			console.error('no canvas');
			return;
		}

		const ctx = canvas.getContext('2d');

		if (!ctx) {
			console.error('no ctx');
			return;
		}
		ctx.font = '15px Georgia';

		(window as any).canvas = canvas;
		(window as any).ctx = ctx;

		import('../js/gridMakerInterface.js').then(({ runGridMaker }) => {
			runGridMaker();
		});
	}, []);

	return (
		<div
			style={{
				backgroundColor: '#565656',
				margin: 0,
				padding: 0,
				display: 'flex',
				justifyContent: 'center',
				alignItems: 'center',
				minHeight: '100vh',
			}}
		>
			<canvas
				id="gridCanvas"
				width="1400"
				height="750"
				style={{
					display: 'block',
					border: '1px solid #333',
				}}
			/>
		</div>
	);
}

export const Route = createFileRoute('/grid')({
	component: GridMaker,
});
