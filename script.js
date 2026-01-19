
document.addEventListener('DOMContentLoaded', function(){

	const { oklch, parse, formatCss, adjust } = culori;

	const rows = 9;
	const cols = 9;
	let middleRow = 1;
	let middleCol = 1;


	function createGrid(rows,cols){

		middleRow = Math.floor(rows/2) + 1;
		middleCol = Math.floor(cols/2) + 1;

		const mainContainer = document.getElementById('mainContainer');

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
	}


	function onInputChange(hexcolor){

		const mainColor = hexcolor;
		const mainColorObj = oklch(parse(mainColor));

		const stepL = .1 * mainColorObj.l.toFixed(2);
		const stepC = .2 * mainColorObj.c.toFixed(2);

		const lightnessMin = mainColorObj.l - stepL * (rows - middleRow);
		const saturationMin = mainColorObj.c - stepC * (cols - middleCol);

		for (let i = 1; i <= cols; i++){
			const saturation = saturationMin + stepC * i;
			for (let j = 1; j <= rows; j++){
				const lightness = lightnessMin + stepL * j;
				const colorObj = {c: saturation, h: mainColorObj.h, l: lightness, mode: "oklch"}
				const colorStr = formatCss(colorObj);
				document.getElementById(`row${j}col${i}`).style.backgroundColor = colorStr;
				console.log('id ', `row${j}col${i}`, 'lightness ', lightness, ' saturation ', saturation);
			}
		}
	}

	createGrid(rows,cols);

	const colorInput = document.getElementById('colorInput');
	colorInput.addEventListener('change', () => onInputChange (colorInput.value));

})