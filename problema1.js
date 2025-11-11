// Problema 1: Promedio de calificaciones con escala en letras
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('grade-form');
    const resultDiv = document.getElementById('result');
    const resultText = document.getElementById('result-text');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Obtener las calificaciones ingresadas
        const grade1 = parseFloat(document.getElementById('grade1').value);
        const grade2 = parseFloat(document.getElementById('grade2').value);
        const grade3 = parseFloat(document.getElementById('grade3').value);
        
        // Validar que las calificaciones estén en el rango correcto
        if (isNaN(grade1) || isNaN(grade2) || isNaN(grade3) || 
            grade1 < 0 || grade1 > 100 || 
            grade2 < 0 || grade2 > 100 || 
            grade3 < 0 || grade3 > 100) {
            alert('Por favor, ingrese calificaciones válidas entre 0 y 100.');
            return;
        }
        
        // Calcular el promedio
        const average = (grade1 + grade2 + grade3) / 3;
        
        // Determinar la calificación en letras
        let letterGrade;
        if (average >= 90) {
            letterGrade = 'A';
        } else if (average >= 80) {
            letterGrade = 'B';
        } else if (average >= 70) {
            letterGrade = 'C';
        } else if (average >= 60) {
            letterGrade = 'D';
        } else {
            letterGrade = 'F';
        }
        
        // Mostrar el resultado
        resultText.textContent = `El promedio de las calificaciones es: ${average.toFixed(2)}. Calificación en letra: ${letterGrade}`;
        resultDiv.style.display = 'block';
    });
});