const button = document.getElementById('gerar');

button.addEventListener('click', function() {
    const min = parseInt(document.getElementById('min').value);
    const max = parseInt(document.getElementById('max').value);

    let result = Math.floor(Math.random() * (max - min + 1)) + min;

    if (isNaN(min) || isNaN(max)) {
        alert('Por favor, insira valores numéricos válidos para mínimo e máximo.');
        return;
    } else if (min >= max) {
        alert('O valor mínimo deve ser menor que o valor máximo.');
        return;
    }

    document.querySelector('#result > span').textContent = result;
});

  