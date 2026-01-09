
document.addEventListener('DOMContentLoaded', function(){
	const colorInput = document.getElementById('colorInput');

	const { oklch, parse, formatCss, adjust } = culori;

	const mainContainer = document.getElementById('mainContainer');

	let rows = 5;
	let cols = 5;
	let middleRow = Math.floor(rows/2) + 1;
	let middleCol = Math.floor(cols/2) + 1;

	console.log('middleRow', middleRow);
	console.log('middleCol', middleRow);

	for (let i=1; i <=rows; i++){
		const rowContainer = document.createElement('div');
		rowContainer.classList.add('color-row-container');
		mainContainer.appendChild(rowContainer);

		for (let j=1; j <=cols; j++){
			const colorBox = document.createElement('div');
			colorBox.classList.add('colorDiv');
			colorBox.id = `row${i}col${j}`;
			rowContainer.appendChild(colorBox);
		}
	}



	// let colorsArr = {};

	const firstColor = '#FF0000';
	const firstColorObj = oklch(parse(firstColor));
	const firstL = firstColorObj.l;
	const step = .1 * firstL.toFixed(2);

	const middleBox = document.getElementById('row3col3');

	middleBox.style.backgroundColor = 'red';

	// start by generating the lighter colors, using 10% lightness of the original color
	for (let i = 1; i <= (cols - middleCol); i++){
		const lighterColorObj = firstColorObj;
		lighterColorObj.l = firstL + step * i;

		const darkerColorObj = firstColorObj;
		darkerColorObj.l = firstL - step * i;
		
		const lighterColorStr = formatCss(lighterColorObj);
		document.getElementById(`row3col${middleCol+i}`).style.backgroundColor = lighterColorStr;

		const darkerColorStr = formatCss(darkerColorObj);
		document.getElementById(`row3col${middleCol-i}`).style.backgroundColor = darkerColorStr;
	}


	console.log('colors array', colorsArr);

	colorsArr = ['white', 'white', 'red', 'oklch(0.75 0.25768 29.23388)','oklch(0.82 0.25768 29.23388)']


	for (let i = middleCol+1; i <=cols; i++){
		console.log(`row${middleRow}col${i}`);
		const colorBox = document.getElementById(`row${middleRow}col${i}`);
		colorBox.style.backgroundColor = colorsArr[i-1];
	}


	// starting testing stuff out here

	// const testDiv1 = document.getElementById('test1');
	// const testDiv2 = document.getElementById('test2');
	// const testDiv3 = document.getElementById('test3');
	// const testDiv4 = document.getElementById('test4');
	// const testDiv5 = document.getElementById('test5');

	// testDiv1.style.backgroundColor = '#FF0000';

	// const colorObjTest1 = oklch(parse('#FF0000'));
	// testDiv1.innerHTML = colorObjTest1.l.toFixed(2);

	// const colorObjTest2 = colorObjTest1;
	// colorObjTest2.l = colorObjTest1.l + 0.1;
	// testDiv2.innerHTML = colorObjTest2.l.toFixed(2);
	// testDiv2.style.backgroundColor = formatCss(colorObjTest2);

	// const colorObjTest3 = colorObjTest2;
	// colorObjTest3.l = colorObjTest2.l + 0.1;
	// testDiv3.innerHTML = colorObjTest3.l.toFixed(2);
	// testDiv3.style.backgroundColor = formatCss(colorObjTest3);

	// const colorObjTest4 = colorObjTest3;
	// colorObjTest4.l = colorObjTest3.l + 0.1;
	// testDiv4.innerHTML = colorObjTest4.l.toFixed(2);
	// testDiv4.style.backgroundColor = formatCss(colorObjTest4);

	// const colorObjTest5 = colorObjTest4;
	// colorObjTest5.l = 1;
	// // testDiv5.innerHTML = colorObjTest4.l.toFixed(2);
	// testDiv5.style.backgroundColor = formatCss(colorObjTest5);



	// this is to try 10% of the lightness as opposed to 10% of total lightness


	// const testDiv6 = document.getElementById('test6');
	// const testDiv7 = document.getElementById('test7');
	// const testDiv8 = document.getElementById('test8');
	// const testDiv9 = document.getElementById('test9');
	// const testDiv10 = document.getElementById('test10');

	// testDiv6.style.backgroundColor = '#FF0000';

	// const colorObjTest6 = oklch(parse('#FF0000'));
	// // testDiv6.innerHTML = colorObjTest6.l.toFixed(2);

	// const colorObjTest7 = colorObjTest6;
	// colorObjTest7.l = colorObjTest6.l * 1.1;
	// // testDiv7.innerHTML = colorObjTest7.l.toFixed(2);
	// testDiv7.style.backgroundColor = formatCss(colorObjTest7);

	// const colorObjTest8 = colorObjTest7;
	// colorObjTest8.l = colorObjTest7.l * 1.1;
	// // testDiv8.innerHTML = colorObjTest8.l.toFixed(2);
	// testDiv8.style.backgroundColor = formatCss(colorObjTest8);

	// const colorObjTest9 = colorObjTest8;
	// colorObjTest9.l = colorObjTest8.l * 1.1;
	// // testDiv9.innerHTML = colorObjTest9.l.toFixed(2);
	// testDiv9.style.backgroundColor = formatCss(colorObjTest9);

	// const colorObjTest10 = colorObjTest9;
	// colorObjTest10.l = colorObjTest8.l * 1.1;
	// // testDiv10.innerHTML = colorObjTest9.l.toFixed(2);
	// testDiv10.style.backgroundColor = formatCss(colorObjTest10);

	// end of testing stuff out





	// function createRowOfColors(){
	// 	const colorRowContainer = document.getElementById('colorRowContainer');

	// 	for (let i=1; i<=5; i++){
	// 		const colorDiv = document.createElement('div');
	// 		colorDiv.classList.add('colorDiv');
	// 		colorDiv.style.border = '2px solid lightgrey';
	// 		colorDiv.style.boxSizing = 'border-box';
	// 		colorDiv.id = `colorDiv${i}`;
	// 		colorRowContainer.appendChild(colorDiv);
	// 	}
	// }

	// createRowOfColors();

	function onInputChange(hexcolor){
		// this function received a hex color value
		// culori function oklch(parse) then parses that hex value into an oklch object
		// culori function formatCss then parses that object into a CSS string that the .style.backgroundColor requires
		
		const colorObj1 = oklch(parse(hexcolor));
		console.log('first color l is', colorObj1.l);
		// document.getElementById('colorDiv1').style.backgroundColor = formatCss(colorObj1);
		// document.getElementById('colorDiv1').style.border = 'none';

		// for (let i=2; i<=5; i++){
		// 	const colorObj = colorObj1;
		// 	colorObj.l = Math.min(1, colorObj.l + (i * .05));
		// 	console.log('here is the color l', colorObj.l);
		// 	const colorDiv = document.getElementById(`colorDiv${i}`)
		// 	colorDiv.style.backgroundColor = formatCss(colorObj);
		// 	colorDiv.style.border = 'none';
		// }

	}

	colorInput.addEventListener('change', () => onInputChange (colorInput.value));

})