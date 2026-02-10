function showMessage(text, className, duration){
	const msg = document.getElementById('message');
	msg.textContent = '';
	const span = document.createElement('span');
	span.textContent = text;
	if(className) span.classList.add(className);
	msg.appendChild(span);
	if(duration){
		setTimeout(()=>{
			if(msg.contains(span)) msg.removeChild(span);
		}, duration);
	}
}

// Setup initial absolute positions for buttons
const container = document.querySelector('.buttons');
const btnYes = document.getElementById('yes');
const btnNo = document.getElementById('no');

function placeInitialButtons(){
	// ensure container has dimensions
	const cw = container.clientWidth;
	const ch = container.clientHeight;
	const bw = btnNo.offsetWidth;
	// place yes on left, no on right
	btnYes.style.left = Math.max(8, Math.round(cw * 0.12)) + 'px';
	btnYes.style.top = Math.round((ch - btnYes.offsetHeight) / 2) + 'px';
	btnNo.style.left = Math.max(8, Math.round(cw * 0.66)) + 'px';
	btnNo.style.top = Math.round((ch - btnNo.offsetHeight) / 2) + 'px';
}

window.addEventListener('load', placeInitialButtons);
window.addEventListener('resize', placeInitialButtons);

// Move the 'No' button in one of four cardinal directions when hovered
btnNo.addEventListener('mouseenter', function moveNo(){
	const rectC = container.getBoundingClientRect();
	const rectB = btnNo.getBoundingClientRect();
	const bw = rectB.width;
	const bh = rectB.height;
	const padding = 8;
	// compute allowed bounds inside container
	const minLeft = padding;
	const maxLeft = rectC.width - bw - padding;
	const minTop = 0;
	const maxTop = rectC.height - bh;

	// pick direction: 0=up,1=right,2=down,3=left
	const dir = Math.floor(Math.random()*4);
	// movement amount (pixels)
	const move = Math.round(Math.min(140, rectC.width * 0.45));

	// current numeric left/top
	const curLeft = parseInt(btnNo.style.left || 0, 10);
	const curTop = parseInt(btnNo.style.top || 0, 10);

	let newLeft = curLeft;
	let newTop = curTop;

	if(dir === 0){ // up
		newTop = Math.max(minTop, curTop - move);
	} else if(dir === 1){ // right
		newLeft = Math.min(maxLeft, curLeft + move);
	} else if(dir === 2){ // down
		newTop = Math.min(maxTop, curTop + move);
	} else { // left
		newLeft = Math.max(minLeft, curLeft - move);
	}

	// apply new position
	btnNo.style.left = newLeft + 'px';
	btnNo.style.top = newTop + 'px';
});

// click handlers remain: yes shows pop, no shows flying message


btnYes.addEventListener('click', ()=>{
	showMessage("Sge Tuwad na ka dugay", 'pop', 1400);
});

