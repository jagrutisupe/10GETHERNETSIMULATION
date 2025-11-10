/**
 * Main Application Controller
 * Coordinates all 10G Ethernet components
 */

// Initialize all modules
const encoder = new Encoder64b66b();
const framing = new EthernetFraming();
const modulation = new NRZIModulation();
const multiplexing = new FourLaneMultiplexing();
const network = new NetworkDiameter();

// Global state
let currentData = '';

// DOM Elements
const dataInput = document.getElementById('dataInput');
const runBtn = document.getElementById('runBtn');
// const downloadBtn = document.getElementById('downloadBtn');
const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Set up event listeners
    runBtn.addEventListener('click', runSimulation);
    // downloadBtn.addEventListener('click', downloadAllCode);

    // Tab switching
    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabName = btn.getAttribute('data-tab');
            switchTab(tabName);
        });
    });

    // Run initial simulation
    runSimulation();
});

/**
 * Run complete simulation
 */
function runSimulation() {
    currentData = dataInput.value || 'Hello10GEthernet';

    // Update all visualizations
    updateEncodingTab();
    updateFramingTab();
    updateModulationTab();
    updateMultiplexingTab();
    updateDiameterTab();

    console.log('Simulation completed for:', currentData);
}

/**
 * Update Encoding Tab
 */
function updateEncodingTab() {
    const output = document.getElementById('encodingOutput');
    output.innerHTML = encoder.visualizeEncoding(currentData);
}

/**
 * Update Framing Tab
 */
function updateFramingTab() {
    const output = document.getElementById('framingOutput');
    output.innerHTML = framing.visualizeFrame(currentData);
}

/**
 * Update Modulation Tab
 */
function updateModulationTab() {
    const output = document.getElementById('modulationOutput');

    // Get encoded data and convert to binary string
    const encodedResult = encoder.encode(currentData);
    const binaryData = encodedResult.encodedBlocks.join('');

    output.innerHTML = modulation.visualizeModulation(binaryData);
}

/**
 * Update Multiplexing Tab
 */
function updateMultiplexingTab() {
    const output = document.getElementById('multiplexingOutput');

    // Get modulated signal
    const encodedResult = encoder.encode(currentData);
    const binaryData = encodedResult.encodedBlocks.join('');
    const modulatedSignal = modulation.modulate(binaryData);

    output.innerHTML = multiplexing.visualizeMultiplexing(modulatedSignal);
}

/**
 * Update Network Diameter Tab
 */
function updateDiameterTab() {
    const output = document.getElementById('diameterOutput');

    // Use typical 10GBASE-LR parameters
    const distance = 10000; // 10km
    const frameSize = Math.max(currentData.length, 64); // Minimum frame size

    output.innerHTML = network.visualizeNetworkDiameter(distance, frameSize);
}

/**
 * Switch between tabs
 */
function switchTab(tabName) {
    // Remove active class from all tabs and contents
    tabButtons.forEach(btn => btn.classList.remove('active'));
    tabContents.forEach(content => content.classList.remove('active'));

    // Add active class to selected tab and content
    const selectedBtn = document.querySelector(`[data-tab="${tabName}"]`);
    const selectedContent = document.getElementById(tabName);

    if (selectedBtn && selectedContent) {
        selectedBtn.classList.add('active');
        selectedContent.classList.add('active');
    }
}

// /**
//  * Download all code files as a zip
//  */
// function downloadAllCode() {
//     const allCode = generateAllCodeFiles();

//     // Create a text file with all code
//     const blob = new Blob([allCode], { type: 'text/plain' });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement('a');
//     a.href = url;
//     a.download = '10G-Ethernet-Complete-Code.txt';
//     document.body.appendChild(a);
//     a.click();
//     document.body.removeChild(a);
//     URL.revokeObjectURL(url);

//     alert('Code downloaded! Extract files according to the structure provided in the file.');
// }

/**
 * Generate complete code package
 */
function generateAllCodeFiles() {
    return `
==============================================
10 GIGABIT ETHERNET IMPLEMENTATION
Complete Source Code Package
==============================================

This package contains all code files for the 10G Ethernet implementation.
Extract each section into separate files as indicated.

==============================================
PROJECT STRUCTURE:
==============================================
10G-Ethernet-Project/
├── index.html
├── styles.css
├── app.js
├── src/
│   ├── encoder.js
│   ├── framing.js
│   ├── modulation.js
│   ├── multiplexing.js
│   └── network.js
└── README.md

==============================================
FILE: index.html
==============================================
${document.documentElement.outerHTML}

==============================================
FILE: styles.css
==============================================
${Array.from(document.styleSheets)
    .filter(sheet => sheet.href && sheet.href.includes('styles.css'))
    .map(sheet => {
        try {
            return Array.from(sheet.cssRules)
                .map(rule => rule.cssText)
                .join('\\n');
        } catch (e) {
            return '/* Could not extract CSS */';
        }
    })
    .join('\\n')}

==============================================
FILE: app.js
==============================================
${app.js.toString()}

==============================================
FILE: src/encoder.js
==============================================
// See encoder.js in the source code

==============================================
FILE: src/framing.js
==============================================
// See framing.js in the source code

==============================================
FILE: src/modulation.js
==============================================
// See modulation.js in the source code

==============================================
FILE: src/multiplexing.js
==============================================
// See multiplexing.js in the source code

==============================================
FILE: src/network.js
==============================================
// See network.js in the source code

==============================================
FILE: README.md
==============================================
# 10 Gigabit Ethernet Implementation

## Overview
Complete implementation of 10G Ethernet concepts including:
- 64b/66b Line Encoding
- Ethernet Frame Structure
- NRZ-I Modulation
- 4-Lane Multiplexing
- Network Diameter Calculations

## How to Run
1. Open index.html in a web browser
2. Enter data in the input field
3. Click "Run Simulation"
4. Explore each tab for different components

## Components

### 1. 64b/66b Encoding (encoder.js)
- Converts 64-bit blocks to 66-bit blocks
- Adds sync headers for clock recovery
- 97% efficient encoding

### 2. Ethernet Framing (framing.js)
- Complete IEEE 802.3 frame structure
- Preamble, SFD, MAC addresses
- Payload encapsulation and FCS

### 3. NRZ-I Modulation (modulation.js)
- Non-Return-to-Zero Inverted line coding
- Signal transitions on '1' bits
- Better clock recovery

### 4. 4-Lane Multiplexing (multiplexing.js)
- Distributes data across 4 lanes
- Each lane: 3.125 Gbps
- Total: 10.3125 Gbps (encoded)

### 5. Network Diameter (network.js)
- Propagation delay calculations
- RTT and timing analysis
- Support for various 10G standards

## Standards Compliance
- IEEE 802.3ae (10 Gigabit Ethernet)
- Clause 49 (64b/66b encoding)
- Clause 3 (Frame format)

## Author
Computer Networks Course Project

## License
Educational Use

==============================================
END OF CODE PACKAGE
==============================================

INSTRUCTIONS:
1. Create the project folder structure as shown above
2. Copy each file section into its respective file
3. Open index.html in a web browser
4. No additional dependencies required!

For questions or issues, refer to the course materials.
`;
}

// Helper function for console logging
function logSimulationStep(step, data) {
    console.log(`[${step}]`, data);
}

// Export for debugging
window.debugModules = {
    encoder,
    framing,
    modulation,
    multiplexing,
    network
};