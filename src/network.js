/**
 * Network Diameter Calculations
 * For 10 Gigabit Ethernet Networks
 * 
 * Calculates critical timing parameters including:
 * - Propagation delay
 * - Transmission delay
 * - Round-trip time
 * - Maximum network diameter
 */

class NetworkDiameter {
    constructor() {
        // Physical constants
        this.SPEED_OF_LIGHT = 299792458; // m/s in vacuum
        this.FIBER_PROPAGATION_SPEED = 2e8; // m/s in fiber (67% of c)
        this.COPPER_PROPAGATION_SPEED = 2.3e8; // m/s in copper

        // 10G Ethernet parameters
        this.BIT_RATE = 10e9; // 10 Gbps
        this.ENCODED_BIT_RATE = 10.3125e9; // With 64b/66b encoding

        // Standard specifications
        this.standards = {
            '10GBASE-SR': { maxDistance: 300, medium: 'Multimode Fiber', wavelength: '850nm' },
            '10GBASE-LR': { maxDistance: 10000, medium: 'Single-mode Fiber', wavelength: '1310nm' },
            '10GBASE-ER': { maxDistance: 40000, medium: 'Single-mode Fiber', wavelength: '1550nm' },
            '10GBASE-T': { maxDistance: 100, medium: 'Cat6a/Cat7 Copper', wavelength: 'N/A' },
            '10GBASE-CX4': { maxDistance: 15, medium: 'Copper CX4', wavelength: 'N/A' }
        };
    }

    /**
     * Calculate propagation delay
     */
    calculatePropagationDelay(distance, medium = 'fiber') {
        const speed = medium === 'fiber' ? this.FIBER_PROPAGATION_SPEED : this.COPPER_PROPAGATION_SPEED;
        return distance / speed; // seconds
    }

    /**
     * Calculate transmission delay
     */
    calculateTransmissionDelay(frameSize, encoded = true) {
        const bitRate = encoded ? this.ENCODED_BIT_RATE : this.BIT_RATE;
        const bits = frameSize * 8; // Convert bytes to bits
        return bits / bitRate; // seconds
    }

    /**
     * Calculate round-trip time
     */
    calculateRTT(distance, medium = 'fiber') {
        return 2 * this.calculatePropagationDelay(distance, medium);
    }

    /**
     * Calculate bit period (time for one bit)
     */
    calculateBitPeriod(encoded = true) {
        const bitRate = encoded ? this.ENCODED_BIT_RATE : this.BIT_RATE;
        return 1 / bitRate; // seconds
    }

    /**
     * Calculate slot time (minimum frame time for collision detection)
     */
    calculateSlotTime() {
        // Note: 10G Ethernet is full-duplex only, no CSMA/CD
        // This is for reference/comparison with slower Ethernet
        const minFrameSize = 64; // bytes
        return this.calculateTransmissionDelay(minFrameSize, false);
    }

    /**
     * Calculate maximum network diameter
     */
    calculateMaxDiameter(standard = '10GBASE-LR') {
        if (!this.standards[standard]) {
            return null;
        }

        const spec = this.standards[standard];
        const medium = spec.medium.includes('Fiber') ? 'fiber' : 'copper';

        return {
            standard: standard,
            maxDistance: spec.maxDistance,
            medium: spec.medium,
            wavelength: spec.wavelength,
            propagationDelay: this.calculatePropagationDelay(spec.maxDistance, medium),
            rtt: this.calculateRTT(spec.maxDistance, medium),
            propagationDelayNs: (this.calculatePropagationDelay(spec.maxDistance, medium) * 1e9).toFixed(2),
            rttNs: (this.calculateRTT(spec.maxDistance, medium) * 1e9).toFixed(2)
        };
    }

    /**
     * Calculate comprehensive network metrics
     */
    calculateNetworkMetrics(distance = 10000, frameSize = 1500) {
        const bitPeriod = this.calculateBitPeriod(true);
        const bitPeriodBase = this.calculateBitPeriod(false);
        const propagationDelay = this.calculatePropagationDelay(distance, 'fiber');
        const transmissionDelay = this.calculateTransmissionDelay(frameSize, true);
        const rtt = this.calculateRTT(distance, 'fiber');
        const slotTime = this.calculateSlotTime();

        // Calculate bits on the wire
        const bitsInFlight = Math.ceil(propagationDelay / bitPeriod);

        return {
            // Input parameters
            distance: distance,
            distanceKm: (distance / 1000).toFixed(2),
            frameSize: frameSize,

            // Time calculations (in various units)
            bitPeriodNs: (bitPeriod * 1e9).toFixed(4),
            bitPeriodBasNs: (bitPeriodBase * 1e9).toFixed(4),
            propagationDelayNs: (propagationDelay * 1e9).toFixed(2),
            propagationDelayUs: (propagationDelay * 1e6).toFixed(2),
            transmissionDelayNs: (transmissionDelay * 1e9).toFixed(2),
            transmissionDelayUs: (transmissionDelay * 1e6).toFixed(2),
            rttNs: (rtt * 1e9).toFixed(2),
            rttUs: (rtt * 1e6).toFixed(2),
            slotTimeNs: (slotTime * 1e9).toFixed(2),

            // Network characteristics
            bitsInFlight: bitsInFlight,
            bandwidth: (this.BIT_RATE / 1e9).toFixed(2) + ' Gbps',
            encodedBandwidth: (this.ENCODED_BIT_RATE / 1e9).toFixed(4) + ' Gbps',

            // Efficiency
            bandwidthDelayProduct: (this.BIT_RATE * propagationDelay / 8).toFixed(0) + ' bytes',
            efficiency: ((frameSize / (frameSize + (bitsInFlight / 8))) * 100).toFixed(2) + '%'
        };
    }

    /**
     * Compare different 10G standards
     */
    compareStandards() {
        const comparison = [];

        Object.keys(this.standards).forEach(std => {
            const data = this.calculateMaxDiameter(std);
            if (data) {
                comparison.push(data);
            }
        });

        return comparison;
    }

    /**
     * Visualize network diameter calculations
     */
    visualizeNetworkDiameter(distance = 10000, frameSize = 1500) {
        const metrics = this.calculateNetworkMetrics(distance, frameSize);
        const standards = this.compareStandards();

        let html = '<div class="output-section">';

        // Input Configuration
        html += '<h3>⚙️ Configuration</h3>';
        html += `<div class="binary-block">`;
        html += `<strong>Distance:</strong> ${metrics.distance} m (${metrics.distanceKm} km)<br>`;
        html += `<strong>Frame Size:</strong> ${metrics.frameSize} bytes<br>`;
        html += `<strong>Medium:</strong> Single-mode fiber<br>`;
        html += `<strong>Propagation Speed:</strong> ${(this.FIBER_PROPAGATION_SPEED / 1e6).toFixed(0)} km/s (67% speed of light)`;
        html += `</div>`;

        // Critical Timing Metrics
        html += '<h3>⏱️ Timing Metrics</h3>';
        html += '<div class="metrics-grid">';

        const metricsDisplay = [
            { label: 'Bit Period', value: metrics.bitPeriodNs + ' ns', desc: 'Duration of one bit (encoded)' },
            { label: 'Propagation Delay', value: metrics.propagationDelayUs + ' μs', desc: 'One-way signal travel time' },
            { label: 'Transmission Delay', value: metrics.transmissionDelayUs + ' μs', desc: 'Time to transmit frame' },
            { label: 'Round Trip Time', value: metrics.rttUs + ' μs', desc: 'Signal travel time both ways' },
            { label: 'Bits in Flight', value: metrics.bitsInFlight, desc: 'Bits on wire during propagation' },
            { label: 'Bandwidth-Delay Product', value: metrics.bandwidthDelayProduct, desc: 'Pipe capacity' }
        ];

        metricsDisplay.forEach(m => {
            html += `<div class="metric-card">`;
            html += `<div class="metric-value">${m.value}</div>`;
            html += `<div class="metric-label">${m.label}</div>`;
            html += `<div class="metric-desc">${m.desc}</div>`;
            html += `</div>`;
        });

        html += '</div>';

        // Detailed Calculations
        html += '<h3>🔢 Detailed Calculations</h3>';
        html += '<div class="binary-block">';
        html += `<strong>Bit Period (encoded):</strong> 1 / ${(this.ENCODED_BIT_RATE / 1e9).toFixed(4)} Gbps = ${metrics.bitPeriodNs} ns<br>`;
        html += `<strong>Bit Period (base):</strong> 1 / ${(this.BIT_RATE / 1e9).toFixed(2)} Gbps = ${metrics.bitPeriodBasNs} ns<br><br>`;

        html += `<strong>Propagation Delay:</strong> ${metrics.distance} m / ${(this.FIBER_PROPAGATION_SPEED / 1e6).toFixed(0)} km/s = ${metrics.propagationDelayUs} μs<br>`;
        html += `<strong>Transmission Delay:</strong> (${metrics.frameSize} bytes × 8) / ${(this.ENCODED_BIT_RATE / 1e9).toFixed(4)} Gbps = ${metrics.transmissionDelayUs} μs<br><br>`;

        html += `<strong>Round Trip Time:</strong> 2 × ${metrics.propagationDelayUs} μs = ${metrics.rttUs} μs<br>`;
        html += `<strong>Bits in Flight:</strong> ${metrics.propagationDelayUs} μs / ${metrics.bitPeriodNs} ns ≈ ${metrics.bitsInFlight} bits<br><br>`;

        html += `<strong>Bandwidth-Delay Product:</strong> ${(this.BIT_RATE / 1e9).toFixed(2)} Gbps × ${metrics.propagationDelayUs} μs = ${metrics.bandwidthDelayProduct}`;
        html += '</div>';

        // Standards Comparison
        html += '<h3>📏 10G Ethernet Standards Comparison</h3>';
        html += '<div class="binary-block">';
        html += '<table style="width:100%; border-collapse: collapse; font-size: 0.9em;">';
        html += '<tr style="background: #667eea; color: white;">';
        html += '<th style="padding:8px; text-align:left;">Standard</th>';
        html += '<th style="padding:8px;">Max Distance</th>';
        html += '<th style="padding:8px;">Medium</th>';
        html += '<th style="padding:8px;">Wavelength</th>';
        html += '<th style="padding:8px;">Propagation Delay</th>';
        html += '<th style="padding:8px;">RTT</th>';
        html += '</tr>';

        standards.forEach((std, idx) => {
            const bgColor = idx % 2 === 0 ? '#f8f9fa' : 'white';
            html += `<tr style="background: ${bgColor};">`;
            html += `<td style="padding:8px; font-weight:bold;">${std.standard}</td>`;
            html += `<td style="padding:8px; text-align:center;">${std.maxDistance} m</td>`;
            html += `<td style="padding:8px;">${std.medium}</td>`;
            html += `<td style="padding:8px; text-align:center;">${std.wavelength}</td>`;
            html += `<td style="padding:8px; text-align:center;">${std.propagationDelayNs} ns</td>`;
            html += `<td style="padding:8px; text-align:center;">${std.rttNs} ns</td>`;
            html += `</tr>`;
        });

        html += '</table>';
        html += '</div>';

        // Why Network Diameter Matters
        html += '<h3>❓ Why Network Diameter Matters</h3>';
        html += `<div class="binary-block">`;
        html += `<strong>Full-Duplex Operation:</strong><br>`;
        html += `10G Ethernet operates in full-duplex mode only (no half-duplex). `;
        html += `This eliminates collision detection (CSMA/CD) and removes the traditional network diameter limitations `;
        html += `based on minimum frame size and round-trip time.<br><br>`;

        html += `<strong>However, distance still matters for:</strong><br>`;
        html += `• <strong>Signal Attenuation:</strong> Longer distances = weaker signals<br>`;
        html += `• <strong>Latency:</strong> Affects application performance and throughput<br>`;
        html += `• <strong>Jitter & Timing:</strong> Clock recovery and synchronization<br>`;
        html += `• <strong>Buffer Requirements:</strong> More bits in flight = larger buffers<br>`;
        html += `• <strong>Flow Control:</strong> Distance affects pause frame effectiveness<br><br>`;

        html += `<strong>Maximum Distance Limitations:</strong><br>`;
        html += `Unlike older Ethernet (10/100/1000), 10G maximum distances are primarily limited by:`;
        html += `<ul style="margin: 10px 0 0 20px;">`;
        html += `<li><strong>Optical Power Budget:</strong> Transmitter power vs receiver sensitivity</li>`;
        html += `<li><strong>Dispersion:</strong> Signal spreading in fiber</li>`;
        html += `<li><strong>Physical Medium:</strong> Fiber type, copper category</li>`;
        html += `</ul>`;
        html += `</div>`;

        // Practical Implications
        html += '<h3>💡 Practical Implications</h3>';
        html += `<div class="binary-block">`;
        html += `<strong>For a ${metrics.distanceKm} km link:</strong><br>`;
        html += `• You can have ${metrics.bitsInFlight} bits "in the air" at any moment<br>`;
        html += `• That's ${(metrics.bitsInFlight / 8).toFixed(0)} bytes of data traveling<br>`;
        html += `• ACKs take ${metrics.rttUs} μs round-trip<br>`;
        html += `• Window size should be at least ${metrics.bandwidthDelayProduct} for full utilization<br>`;
        html += `• At 10 Gbps, that's ${(this.BIT_RATE / 1e9 * 1000 / 8).toFixed(0)} MB/second throughput`;
        html += `</div>`;

        html += '</div>';
        return html;
    }
}

// Export for use in main app
if (typeof module !== 'undefined' && module.exports) {
    module.exports = NetworkDiameter;
}