// Problema 4: Promedio de notas para N estudiantes
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('students-form');
    const gradeInputsDiv = document.getElementById('grade-inputs');
    const gradeFieldsDiv = document.getElementById('grade-fields');
    const resultDiv = document.getElementById('result');
    const resultText = document.getElementById('result-text');
    const enterGradesBtn = document.getElementById('enter-grades-btn');
    const calculateAveragesBtn = document.getElementById('calculate-averages');
    
    let studentCount = 0;
    
    enterGradesBtn.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Obtener la cantidad de estudiantes
        studentCount = parseInt(document.getElementById('student-count').value);
        
        // Validar la cantidad de estudiantes
        if (isNaN(studentCount) || studentCount < 1) {
            alert('Por favor, ingrese una cantidad válida de estudiantes (mayor a 0).');
            return;
        }
        
        // Crear campos para ingresar las notas
        gradeFieldsDiv.innerHTML = '';
        for (let i = 1; i <= studentCount; i++) {
            const studentField = document.createElement('div');
            studentField.className = 'student-group';
            studentField.innerHTML = `
                <h4>Estudiante ${i}:</h4>
                <div class="form-group">
                    <label for="grade1-${i}">Nota 1:</label>
                    <input type="number" id="grade1-${i}" min="0" max="100" required>
                </div>
                <div class="form-group">
                    <label for="grade2-${i}">Nota 2:</label>
                    <input type="number" id="grade2-${i}" min="0" max="100" required>
                </div>
            `;
            gradeFieldsDiv.appendChild(studentField);
        }
        
        // Mostrar la sección de notas
        gradeInputsDiv.style.display = 'block';
    });
    
    calculateAveragesBtn.addEventListener('click', function() {
        // Recopilar todas las notas y calcular promedios
        let resultsHTML = '';
        let validInputs = true;
        
        for (let i = 1; i <= studentCount; i++) {
            const grade1Input = document.getElementById(`grade1-${i}`);
            const grade2Input = document.getElementById(`grade2-${i}`);
            
            const grade1 = parseFloat(grade1Input.value);
            const grade2 = parseFloat(grade2Input.value);
            
            if (isNaN(grade1) || isNaN(grade2) || 
                grade1 < 0 || grade1 > 100 || 
                grade2 < 0 || grade2 > 100) {
                alert(`Por favor, ingrese notas válidas (0-100) para el estudiante ${i}.`);
                validInputs = false;
                break;
            }
            
            const average = (grade1 + grade2) / 2;
            resultsHTML += `<p><strong>Estudiante ${i}:</strong> El promedio de las notas es: ${average.toFixed(2)}</p>`;
        }
        
        if (validInputs) {
            // Mostrar los resultados
            resultText.innerHTML = resultsHTML;
            resultDiv.style.display = 'block';
        }
    });
});