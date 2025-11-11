// Problema 2: Identificación del día de la semana
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('day-form');
    const resultDiv = document.getElementById('result');
    const resultText = document.getElementById('result-text');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Obtener el número ingresado
        const dayNumber = parseInt(document.getElementById('day-number').value);
        
        // Validar que el número esté en el rango correcto
        if (isNaN(dayNumber) || dayNumber < 1 || dayNumber > 7) {
            alert('Por favor, ingrese un número válido entre 1 y 7.');
            return;
        }
        
        // Determinar el día de la semana
        let dayName;
        switch(dayNumber) {
            case 1:
                dayName = 'Lunes';
                break;
            case 2:
                dayName = 'Martes';
                break;
            case 3:
                dayName = 'Miércoles';
                break;
            case 4:
                dayName = 'Jueves';
                break;
            case 5:
                dayName = 'Viernes';
                break;
            case 6:
                dayName = 'Sábado';
                break;
            case 7:
                dayName = 'Domingo';
                break;
            default:
                dayName = 'Número inválido';
        }
        
        // Mostrar el resultado
        resultText.textContent = `El día correspondiente al número ${dayNumber} es: ${dayName}`;
        resultDiv.style.display = 'block';
    });
});