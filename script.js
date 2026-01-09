
document.addEventListener('DOMContentLoaded', function(){

	const { oklch, parse, formatCss, adjust } = culori;

	const rows = 1;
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
		const step = .1 * mainColorObj.l.toFixed(2);

		const middleBox = document.getElementById(`row${middleRow}col${middleCol}`);
		middleBox.style.backgroundColor = hexcolor;

		for (let i = 1; i <= (cols - middleCol); i++){
			const lighterColorObj = {...mainColorObj};
			lighterColorObj.l = lighterColorObj.l + step * i;
			const lighterColorStr = formatCss(lighterColorObj);
			document.getElementById(`row${middleRow}col${middleCol+i}`).style.backgroundColor = lighterColorStr;

			const darkerColorObj = {...mainColorObj};
			darkerColorObj.l = darkerColorObj.l - step * i;
			const darkerColorStr = formatCss(darkerColorObj);
			document.getElementById(`row${middleRow}col${middleCol-i}`).style.backgroundColor = darkerColorStr;

			if (i == (cols - middleCol)){
				document.getElementById('gradientBox').bacground = `linear-gradient(to right in oklch, ${lighterColorStr}, ${darkerColorStr})`;
			}
		}

	}

	createGrid(rows,cols);

	const colorInput = document.getElementById('colorInput');
	colorInput.addEventListener('change', () => onInputChange (colorInput.value));

})