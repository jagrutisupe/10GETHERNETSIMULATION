/**
 * NRZ-I (Non-Return-to-Zero Inverted) Modulation
 * 
 * Line coding scheme where:
 * - '1' bit = transition (change signal level)
 * - '0' bit = no transition (maintain signal level)
 * 
 * Advantages:
 * - Better clock recovery than NRZ
 * - Eliminates DC component with proper encoding
 * - Self-clocking on transitions
 */

class NRZIModulation {
    constructor() {
        this.SIGNAL_HIGH = 1;
        this.SIGNAL_LOW = 0;
    }

    /**
     * Modulate binary data using NRZ-I
     */
    modulate(binaryData) {
        const signal = [];
        let currentLevel = this.SIGNAL_LOW; // Start with low signal

        // Process each bit
        for (let i = 0; i < binaryData.length; i++) {
            const bit = binaryData[i];

            if (bit === '1') {
                // Transition on '1'
                currentLevel = currentLevel === this.SIGNAL_HIGH ? this.SIGNAL_LOW : this.SIGNAL_HIGH;
            }
            // No transition on '0' - maintain current level

            signal.push({
                bit: bit,
                level: currentLevel,
                position: i,
                transition: bit === '1'
            });
        }

        return signal;
    }

    /**
     * Demodulate NRZ-I signal back to binary
     */
    demodulate(signal) {
        const binary = [];

        for (let i = 1; i < signal.length; i++) {
            // Check if transition occurred
            if (signal[i].level !== signal[i - 1].level) {
                binary.push('1'); // Transition = '1'
            } else {
                binary.push('0'); // No transition = '0'
            }
        }

        return binary.join('');
    }

    /**
     * Compare NRZ vs NRZ-I
     */
    compareModulations(binaryData) {
        // NRZ: Direct mapping (1=high, 0=low)
        const nrz = binaryData.split('').map(bit => bit === '1' ? 1 : 0);

        // NRZ-I: Transition on 1, no transition on 0
        const nrzi = this.modulate(binaryData);

        return {
            nrz: nrz,
            nrzi: nrzi,
            binaryData: binaryData
        };
    }

    /**
     * Calculate modulation statistics
     */
    getModulationStats(binaryData) {
        const signal = this.modulate(binaryData);

        const transitions = signal.filter(s => s.transition).length;
        const highTime = signal.filter(s => s.level === this.SIGNAL_HIGH).length;
        const lowTime = signal.filter(s => s.level === this.SIGNAL_LOW).length;

        return {
            totalBits: binaryData.length,
            transitions: transitions,
            transitionRate: (transitions / binaryData.length * 100).toFixed(2) + '%',
            highTime: highTime,
            lowTime: lowTime,
            dutyCycle: (highTime / binaryData.length * 100).toFixed(2) + '%',
            avgTransitionDistance: transitions > 0 ? (binaryData.length / transitions).toFixed(2) : 'N/A'
        };
    }

    /**
     * Visualize modulation with signal diagram
     */
    visualizeModulation(binaryData, maxBits = 100) {
        const signal = this.modulate(binaryData.substr(0, maxBits));
        const stats = this.getModulationStats(binaryData);

        let html = '<div class="output-section">';

        // Statistics
        html += '<h3>📊 Modulation Statistics</h3>';
        html += `<div class="binary-block">`;
        html += `<strong>Total Bits:</strong> ${stats.totalBits}<br>`;
        html += `<strong>Transitions:</strong> ${stats.transitions} (${stats.transitionRate})<br>`;
        html += `<strong>High Signal Time:</strong> ${stats.highTime} bits (${stats.dutyCycle})<br>`;
        html += `<strong>Low Signal Time:</strong> ${stats.lowTime} bits<br>`;
        html += `<strong>Avg Transition Distance:</strong> ${stats.avgTransitionDistance} bits`;
        html += `</div>`;

        // Signal Visualization
        html += '<h3>📡 Signal Waveform (First 100 bits)</h3>';
        html += '<div class="signal-container">';

        signal.forEach((s, idx) => {
            const height = s.level === this.SIGNAL_HIGH ? '100%' : '20%';
            const color = s.level === this.SIGNAL_HIGH ? '#28a745' : '#dc3545';
            html += `<div class="signal-bar" style="height: ${height}; background: ${color};" title="Bit ${idx}: ${s.bit} (Level: ${s.level})"></div>`;
        });

        html += '</div>';
        html += '<div class="binary-block">';
        html += '<small>🟢 High Signal (1) | 🔴 Low Signal (0) - Hover over bars for details</small>';
        html += '</div>';

        // Bit-by-Bit Breakdown (first 32 bits)
        html += '<h3>🔍 Bit-by-Bit Analysis (First 32 bits)</h3>';
        html += '<div class="binary-block">';
        html += '<table style="width:100%; font-size: 0.85em; border-collapse: collapse;">';
        html += '<tr style="background: #667eea; color: white;"><th style="padding:5px;">Position</th><th>Input Bit</th><th>Signal Level</th><th>Transition?</th></tr>';

        signal.slice(0, 32).forEach(s => {
            const bgColor = s.position % 2 === 0 ? '#f8f9fa' : 'white';
            const transitionBadge = s.transition ? '<span style="color: #28a745; font-weight: bold;">✓ Yes</span>' : '<span style="color: #6c757d;">No</span>';
            const levelBadge = s.level === this.SIGNAL_HIGH ?
                '<span style="color: #28a745; font-weight: bold;">HIGH (1)</span>' :
                '<span style="color: #dc3545; font-weight: bold;">LOW (0)</span>';

            html += `<tr style="background: ${bgColor};">`;
            html += `<td style="padding:5px; text-align:center;">${s.position}</td>`;
            html += `<td style="padding:5px; text-align:center; font-weight:bold;">${s.bit}</td>`;
            html += `<td style="padding:5px; text-align:center;">${levelBadge}</td>`;
            html += `<td style="padding:5px; text-align:center;">${transitionBadge}</td>`;
            html += `</tr>`;
        });

        html += '</table>';
        html += '</div>';

        // NRZ vs NRZ-I Comparison
        html += '<h3>⚖️ NRZ vs NRZ-I Comparison</h3>';
        const comparison = this.compareModulations(binaryData.substr(0, 32));

        html += '<div class="binary-block">';
        html += `<strong>Binary Input:</strong> ${comparison.binaryData}<br><br>`;

        html += `<strong>NRZ (Direct):</strong><br>`;
        html += `<div style="margin: 10px 0;">`;
        comparison.nrz.forEach((level, idx) => {
            const color = level === 1 ? '#28a745' : '#dc3545';
            html += `<span style="display:inline-block; width:20px; height:20px; background:${color}; margin:2px;" title="Bit ${idx}: ${level}"></span>`;
        });
        html += `</div>`;

        html += `<strong>NRZ-I (Transition on 1):</strong><br>`;
        html += `<div style="margin: 10px 0;">`;
        comparison.nrzi.forEach((s, idx) => {
            const color = s.level === 1 ? '#28a745' : '#dc3545';
            const border = s.transition ? '3px solid #ffc107' : '1px solid #ccc';
            html += `<span style="display:inline-block; width:20px; height:20px; background:${color}; margin:2px; border:${border};" title="Bit ${idx}: ${s.bit} (Transition: ${s.transition})"></span>`;
        });
        html += `</div>`;
        html += `<small>🟡 Yellow border indicates transition occurred</small>`;
        html += '</div>';

        // Technical Details
        html += '<h3>🔧 Technical Advantages</h3>';
        html += `<div class="binary-block">`;
        html += `<strong>Why NRZ-I for 10G Ethernet?</strong><br>`;
        html += `✓ <strong>Clock Recovery:</strong> Transitions provide timing information<br>`;
        html += `✓ <strong>DC Balance:</strong> Combined with 64b/66b encoding ensures no DC drift<br>`;
        html += `✓ <strong>Simple Implementation:</strong> Easy to generate and detect<br>`;
        html += `✓ <strong>Robust:</strong> Less susceptible to polarity inversions<br>`;
        html += `✓ <strong>Bandwidth Efficient:</strong> Fundamental frequency at half bit rate`;
        html += `</div>`;

        html += '</div>';
        return html;
    }
}

// Export for use in main app
if (typeof module !== 'undefined' && module.exports) {
    module.exports = NRZIModulation;
}