// DOM Elements - Inputs
const gateSelect = document.getElementById('gate');
const btnA = document.getElementById('btnA');
const btnB = document.getElementById('btnB');
const btnC = document.getElementById('btnC');
const groupB = document.getElementById('groupB');
const groupC = document.getElementById('groupC');

// DOM Elements - Labels
const labelA = document.getElementById('labelA');
const labelB = document.getElementById('labelB');
const labelC = document.getElementById('labelC');

// DOM Elements - Outputs
const outputDisplay = document.getElementById('outputDisplay');
const carryDisplay = document.getElementById('carryDisplay');
const labelOut1 = document.getElementById('labelOut1');
const labelOut2 = document.getElementById('labelOut2');
const outputContainer2 = document.getElementById('outputContainer2');

// State variables
let valA = 0;
let valB = 0;
let valC = 0;

// Event Listeners for Input Buttons
btnA.addEventListener('click', () => { valA = valA === 0 ? 1 : 0; updateButtonVisuals(btnA, valA); calculateOutput(); });
btnB.addEventListener('click', () => { valB = valB === 0 ? 1 : 0; updateButtonVisuals(btnB, valB); calculateOutput(); });
btnC.addEventListener('click', () => { valC = valC === 0 ? 1 : 0; updateButtonVisuals(btnC, valC); calculateOutput(); });

// Handle Dynamic UI Changes based on Selected Circuit
gateSelect.addEventListener('change', () => {
    const circuit = gateSelect.value;
    
    // Reset all labels to default
    labelA.textContent = 'Input A';
    labelB.textContent = 'Input B';
    labelC.textContent = 'Input C';
    labelOut1.textContent = 'Output';
    
    if (circuit === 'NOT') {
        // 1 Input, 1 Output
        groupB.style.display = 'none';
        groupC.style.display = 'none';
        outputContainer2.style.display = 'none';
        valB = 0; valC = 0; updateButtonVisuals(btnB, valB); updateButtonVisuals(btnC, valC);
    } 
    else if (circuit === 'HALF_ADDER') {
        // 2 Inputs, 2 Outputs
        groupB.style.display = 'flex';
        groupC.style.display = 'none';
        outputContainer2.style.display = 'flex';
        labelOut1.textContent = 'Sum';
        labelOut2.textContent = 'Carry';
        valC = 0; updateButtonVisuals(btnC, valC);
    }
    else if (circuit === 'FULL_ADDER') {
        // 3 Inputs, 2 Outputs
        groupB.style.display = 'flex';
        groupC.style.display = 'flex';
        outputContainer2.style.display = 'flex';
        labelC.textContent = 'Cin';
        labelOut1.textContent = 'Sum';
        labelOut2.textContent = 'Cout';
    }
    else if (circuit === 'MUX_2X1') {
        // 3 Inputs (D0, D1, Select), 1 Output
        groupB.style.display = 'flex';
        groupC.style.display = 'flex';
        outputContainer2.style.display = 'none';
        labelA.textContent = 'D0';
        labelB.textContent = 'D1';
        labelC.textContent = 'Select';
        labelOut1.textContent = 'Y (Out)';
    }
    else {
        // All other Basic Gates (2 Inputs, 1 Output)
        groupB.style.display = 'flex';
        groupC.style.display = 'none';
        outputContainer2.style.display = 'none';
        valC = 0; updateButtonVisuals(btnC, valC);
    }
    
    calculateOutput();
});

// Helper Function: Update Input Buttons
function updateButtonVisuals(btn, val) {
    btn.textContent = val;
    if (val === 1) btn.classList.add('on');
    else btn.classList.remove('on');
}

// Helper Function: Update Output Bulbs
function updateOutputVisual(element, val) {
    element.textContent = val;
    if (val === 1) element.classList.add('active');
    else element.classList.remove('active');
}

// Core Logic Engine
function calculateOutput() {
    const circuit = gateSelect.value;
    let out1 = 0; // Primary Output (Sum, Y, or Gate Output)
    let out2 = 0; // Secondary Output (Carry or Cout)

    switch (circuit) {
        // Basic Gates
        case 'AND': out1 = (valA & valB); break;
        case 'OR':  out1 = (valA | valB); break;
        case 'NOT': out1 = (valA === 0) ? 1 : 0; break;
        case 'NAND': out1 = !(valA & valB) ? 1 : 0; break;
        case 'NOR':  out1 = !(valA | valB) ? 1 : 0; break;
        case 'XOR':  out1 = (valA ^ valB); break;
        case 'XNOR': out1 = !(valA ^ valB) ? 1 : 0; break;
        
        // Combinational Circuits
        case 'HALF_ADDER':
            out1 = (valA ^ valB); // Sum
            out2 = (valA & valB); // Carry
            break;
            
        case 'FULL_ADDER':
            out1 = (valA ^ valB ^ valC); // Sum
            out2 = ((valA & valB) | (valB & valC) | (valA & valC)); // Cout
            break;
            
        case 'MUX_2X1':
            // If Select(valC) is 0, output is D0(valA). If Select is 1, output is D1(valB).
            out1 = (valC === 0) ? valA : valB; 
            break;
    }

    // Update the displays
    updateOutputVisual(outputDisplay, out1);
    if (circuit === 'HALF_ADDER' || circuit === 'FULL_ADDER') {
        updateOutputVisual(carryDisplay, out2);
    }
}

// Initialize on page load
calculateOutput();