// Problema 3: Total de compra en supermercado
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('shopping-form');
    const priceInputsDiv = document.getElementById('price-inputs');
    const priceFieldsDiv = document.getElementById('price-fields');
    const resultDiv = document.getElementById('result');
    const resultText = document.getElementById('result-text');
    const enterPricesBtn = document.getElementById('enter-prices-btn');
    const calculateTotalBtn = document.getElementById('calculate-total');
    
    let productCount = 0;
    
    enterPricesBtn.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Obtener la cantidad de productos
        productCount = parseInt(document.getElementById('product-count').value);
        
        // Validar la cantidad de productos
        if (isNaN(productCount) || productCount < 1) {
            alert('Por favor, ingrese una cantidad válida de productos (mayor a 0).');
            return;
        }
        
        // Crear campos para ingresar los precios
        priceFieldsDiv.innerHTML = '';
        for (let i = 1; i <= productCount; i++) {
            const priceField = document.createElement('div');
            priceField.className = 'form-group';
            priceField.innerHTML = `
                <label for="price-${i}">Precio del producto ${i}:</label>
                <input type="number" id="price-${i}" min="0" step="0.01" required>
            `;
            priceFieldsDiv.appendChild(priceField);
        }
        
        // Mostrar la sección de precios
        priceInputsDiv.style.display = 'block';
    });
    
    calculateTotalBtn.addEventListener('click', function() {
        // Recopilar todos los precios
        let total = 0;
        let validInputs = true;
        
        for (let i = 1; i <= productCount; i++) {
            const priceInput = document.getElementById(`price-${i}`);
            const price = parseFloat(priceInput.value);
            
            if (isNaN(price) || price < 0) {
                alert(`Por favor, ingrese un precio válido para el producto ${i}.`);
                validInputs = false;
                break;
            }
            
            total += price;
        }
        
        if (validInputs) {
            // Mostrar el resultado
            resultText.textContent = `El total a pagar es: $${total.toFixed(2)}`;
            resultDiv.style.display = 'block';
        }
    });
});