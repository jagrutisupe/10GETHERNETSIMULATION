/**
 * 4-Lane Multiplexing Implementation
 * 10GBASE-R Physical Layer
 * 
 * Distributes 10 Gbps data across 4 physical lanes
 * Each lane operates at 2.5 Gbps + overhead
 * Total effective rate: 10.3125 Gbps (with 64b/66b encoding)
 */

class FourLaneMultiplexing {
    constructor() {
        this.NUM_LANES = 4;
        this.LANE_RATE = 2.5; // Gbps per lane (base)
        this.ENCODED_LANE_RATE = 3.125; // Gbps per lane (with 64b/66b overhead)
        this.TOTAL_RATE = 10.0; // Gbps total
        this.TOTAL_ENCODED_RATE = 10.3125; // Gbps with encoding
    }

    /**
     * Distribute data across 4 lanes using round-robin
     */
    multiplex(signal) {
        const lanes = [
            [],
            [],
            [],
            []
        ];

        // Distribute bits in round-robin fashion
        signal.forEach((bit, index) => {
            const laneIndex = index % this.NUM_LANES;
            lanes[laneIndex].push({
                bit: typeof bit === 'object' ? bit.level : bit,
                originalPosition: index,
                lanePosition: lanes[laneIndex].length
            });
        });

        return lanes;
    }

    /**
     * Demultiplex - combine lanes back into single stream
     */
    demultiplex(lanes) {
        const combined = [];
        const maxLength = Math.max(...lanes.map(lane => lane.length));

        // Interleave bits from all lanes
        for (let i = 0; i < maxLength; i++) {
            for (let laneNum = 0; laneNum < this.NUM_LANES; laneNum++) {
                if (lanes[laneNum][i] !== undefined) {
                    combined.push(lanes[laneNum][i]);
                }
            }
        }

        return combined;
    }

    /**
     * Calculate lane statistics
     */
    getLaneStatistics(lanes) {
        const stats = lanes.map((lane, index) => {
            const ones = lane.filter(b => b.bit === 1 || b.bit === '1').length;
            const zeros = lane.filter(b => b.bit === 0 || b.bit === '0').length;

            return {
                laneNumber: index,
                totalBits: lane.length,
                ones: ones,
                zeros: zeros,
                onesPercentage: (ones / lane.length * 100).toFixed(2),
                zerosPercentage: (zeros / lane.length * 100).toFixed(2),
                dataRate: (this.LANE_RATE).toFixed(2) + ' Gbps',
                encodedRate: (this.ENCODED_LANE_RATE).toFixed(4) + ' Gbps'
            };
        });

        return {
            lanes: stats,
            totalRate: this.TOTAL_RATE + ' Gbps',
            totalEncodedRate: this.TOTAL_ENCODED_RATE + ' Gbps',
            efficiency: ((this.TOTAL_RATE / this.TOTAL_ENCODED_RATE) * 100).toFixed(2) + '%'
        };
    }

    /**
     * Simulate lane skew (timing differences between lanes)
     */
    calculateLaneSkew() {
        // In real 10GBASE-R, lane skew is managed by deskew logic
        return {
            maxSkew: '40 ns', // Maximum allowed skew
            typicalSkew: '5-10 ns',
            deskewMethod: 'Alignment markers every 16,384 code blocks',
            bufferSize: '± 40 bits per lane'
        };
    }

    /**
     * Get lane mapping details
     */
    getLaneMapping() {
        return {
            standard: '10GBASE-R (IEEE 802.3ae Clause 49)',
            laneConfiguration: '4 lanes × 3.125 Gbps (encoded)',
            laneNaming: ['Lane 0', 'Lane 1', 'Lane 2', 'Lane 3'],
            distribution: 'Round-robin bit distribution',
            synchronization: 'Per-lane 64b/66b sync headers',
            alignment: 'Alignment markers for deskew',
            physical: {
                '10GBASE-SR': '4 lanes on multimode fiber (850nm)',
                '10GBASE-LR': '1 lane on single-mode fiber (1310nm) - WDM',
                '10GBASE-CX4': '4 lanes on copper (CX4 cable)',
                '10GBASE-KR': '1 lane backplane'
            }
        };
    }

    /**
     * Visualize lane distribution
     */
    visualizeMultiplexing(signal, maxBitsPerLane = 32) {
        const lanes = this.multiplex(signal);
        const stats = this.getLaneStatistics(lanes);
        const skew = this.calculateLaneSkew();
        const mapping = this.getLaneMapping();

        let html = '<div class="output-section">';

        // Overview
        html += '<h3>📊 Multiplexing Overview</h3>';
        html += `<div class="binary-block">`;
        html += `<strong>Configuration:</strong> ${this.NUM_LANES} lanes @ ${this.ENCODED_LANE_RATE} Gbps each<br>`;
        html += `<strong>Total Data Rate:</strong> ${stats.totalRate}<br>`;
        html += `<strong>Total Encoded Rate:</strong> ${stats.totalEncodedRate}<br>`;
        html += `<strong>Efficiency:</strong> ${stats.efficiency}<br>`;
        html += `<strong>Distribution Method:</strong> Round-robin`;
        html += `</div>`;

        // Lane Visualizations
        html += '<h3>🛣️ Lane Distribution</h3>';

        lanes.forEach((lane, laneNum) => {
            const laneStats = stats.lanes[laneNum];
            html += `<div class="lane-container">`;
            html += `<div class="lane-header">Lane ${laneNum} - ${laneStats.dataRate} (${laneStats.totalBits} bits)</div>`;
            html += `<div class="lane-bits">`;

            // Show first maxBitsPerLane bits
            lane.slice(0, maxBitsPerLane).forEach(bitData => {
                const bit = bitData.bit;
                const className = (bit === 1 || bit === '1') ? 'bit-one' : 'bit-zero';
                html += `<div class="bit-box ${className}" title="Position: ${bitData.originalPosition}, Lane Pos: ${bitData.lanePosition}">${bit}</div>`;
            });

            if (lane.length > maxBitsPerLane) {
                html += `<div style="padding: 8px; color: #6c757d;">... +${lane.length - maxBitsPerLane} more bits</div>`;
            }

            html += `</div>`;

            // Lane statistics
            html += `<div style="margin-top: 10px; font-size: 0.9em; color: #6c757d;">`;
            html += `Ones: ${laneStats.ones} (${laneStats.onesPercentage}%) | `;
            html += `Zeros: ${laneStats.zeros} (${laneStats.zerosPercentage}%)`;
            html += `</div>`;
            html += `</div>`;
        });

        // Lane Statistics Table
        html += '<h3>📈 Per-Lane Statistics</h3>';
        html += '<div class="binary-block">';
        html += '<table style="width:100%; border-collapse: collapse;">';
        html += '<tr style="background: #667eea; color: white;">';
        html += '<th style="padding:8px;">Lane</th><th>Bits</th><th>Ones</th><th>Zeros</th><th>Data Rate</th><th>Encoded Rate</th>';
        html += '</tr>';

        stats.lanes.forEach((lane, idx) => {
            const bgColor = idx % 2 === 0 ? '#f8f9fa' : 'white';
            html += `<tr style="background: ${bgColor};">`;
            html += `<td style="padding:8px; text-align:center; font-weight:bold;">Lane ${lane.laneNumber}</td>`;
            html += `<td style="padding:8px; text-align:center;">${lane.totalBits}</td>`;
            html += `<td style="padding:8px; text-align:center;">${lane.ones} (${lane.onesPercentage}%)</td>`;
            html += `<td style="padding:8px; text-align:center;">${lane.zeros} (${lane.zerosPercentage}%)</td>`;
            html += `<td style="padding:8px; text-align:center;">${lane.dataRate}</td>`;
            html += `<td style="padding:8px; text-align:center;">${lane.encodedRate}</td>`;
            html += `</tr>`;
        });

        html += '</table>';
        html += '</div>';

        // Lane Skew Management
        html += '<h3>⏱️ Lane Skew & Synchronization</h3>';
        html += `<div class="binary-block">`;
        html += `<strong>Maximum Allowed Skew:</strong> ${skew.maxSkew}<br>`;
        html += `<strong>Typical Skew:</strong> ${skew.typicalSkew}<br>`;
        html += `<strong>Deskew Method:</strong> ${skew.deskewMethod}<br>`;
        html += `<strong>Deskew Buffer:</strong> ${skew.bufferSize}<br><br>`;
        html += `<em>Lane skew occurs due to different propagation delays in physical lanes. `;
        html += `The receiver uses alignment markers to compensate for this skew.</em>`;
        html += `</div>`;

        // Physical Implementation
        html += '<h3>🔌 Physical Layer Implementations</h3>';
        html += '<div class="binary-block">';
        html += '<table style="width:100%; border-collapse: collapse;">';
        html += '<tr style="background: #667eea; color: white;"><th style="padding:8px; text-align:left;">Standard</th><th style="padding:8px; text-align:left;">Description</th></tr>';

        Object.entries(mapping.physical).forEach(([std, desc], idx) => {
            const bgColor = idx % 2 === 0 ? '#f8f9fa' : 'white';
            html += `<tr style="background: ${bgColor};">`;
            html += `<td style="padding:8px; font-weight:bold;">${std}</td>`;
            html += `<td style="padding:8px;">${desc}</td>`;
            html += `</tr>`;
        });

        html += '</table>';
        html += '</div>';

        // Technical Details
        html += '<h3>🔧 Technical Details</h3>';
        html += `<div class="binary-block">`;
        html += `<strong>Standard:</strong> ${mapping.standard}<br>`;
        html += `<strong>Lane Configuration:</strong> ${mapping.laneConfiguration}<br>`;
        html += `<strong>Distribution:</strong> ${mapping.distribution}<br>`;
        html += `<strong>Synchronization:</strong> ${mapping.synchronization}<br>`;
        html += `<strong>Alignment:</strong> ${mapping.alignment}<br><br>`;
        html += `<strong>Why Multiple Lanes?</strong><br>`;
        html += `• Reduces per-lane speed requirements (3.125 Gbps vs 10.3125 Gbps)<br>`;
        html += `• Easier to implement in physical media<br>`;
        html += `• Better signal integrity at lower speeds<br>`;
        html += `• Parallel transmission increases total throughput`;
        html += `</div>`;

        html += '</div>';
        return html;
    }
}

// Export for use in main app
if (typeof module !== 'undefined' && module.exports) {
    module.exports = FourLaneMultiplexing;
}