function createGrid(dimensions) {
    const container = document.getElementById('container');
    container.style.gridTemplateColumns = `repeat(${dimensions}, 1fr)`;
    container.style.gridTemplateRows = `repeat(${dimensions}, 1fr)`;

    let gridFragment = document.createDocumentFragment();
    for(let i=0; i < dimensions * dimensions; i++){
        let newDiv = document.createElement('div');
        newDiv.id = 'square-'+i;
        newDiv.className = 'grid-square';
        gridFragment.appendChild(newDiv);
        newDiv.addEventListener('mouseover', function() {
            this.style.backgroundColor = 'black';
        });
    }
    document.getElementById('container').appendChild(gridFragment);
}

createGrid(16);

const button = document.getElementById('reset');

button.addEventListener('click', function() {
    let newDimensions = prompt('Choose new dimensions:');
    if (newDimensions && !isNaN(newDimensions) && newDimensions > 0 && newDimensions <= 100) {
        document.getElementById('container').innerHTML = '';
        createGrid(newDimensions);
    }
});


