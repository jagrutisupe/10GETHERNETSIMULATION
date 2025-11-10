/**
 * Ethernet Frame Structure Implementation
 * IEEE 802.3 Standard
 * 
 * Creates complete Ethernet frames with all components:
 * Preamble, SFD, MAC addresses, EtherType, Payload, FCS
 */

class EthernetFraming {
    constructor() {
        // Standard Ethernet components
        this.PREAMBLE = '10101010'.repeat(7); // 7 bytes
        this.SFD = '10101011'; // Start Frame Delimiter (1 byte)
        this.MIN_FRAME_SIZE = 64; // bytes
        this.MAX_FRAME_SIZE = 1518; // bytes
        this.MIN_PAYLOAD = 46; // bytes
        this.MAX_PAYLOAD = 1500; // bytes
    }

    /**
     * Generate random MAC address
     */
    generateMAC() {
        const octets = [];
        for (let i = 0; i < 6; i++) {
            octets.push(Math.floor(Math.random() * 256).toString(16).padStart(2, '0').toUpperCase());
        }
        return octets.join(':');
    }

    /**
     * Simple CRC32 simulation (placeholder)
     * In real implementation, use proper CRC32 algorithm
     */
    calculateCRC32(data) {
        let crc = 0xFFFFFFFF;
        for (let i = 0; i < data.length; i++) {
            crc ^= data.charCodeAt(i);
            for (let j = 0; j < 8; j++) {
                crc = (crc >>> 1) ^ (0xEDB88320 & -(crc & 1));
            }
        }
        return (~crc >>> 0).toString(16).toUpperCase().padStart(8, '0');
    }

    /**
     * Create complete Ethernet frame
     */
    createFrame(payload, destMAC = null, srcMAC = null) {
        // Generate MAC addresses if not provided
        destMAC = destMAC || this.generateMAC();
        srcMAC = srcMAC || this.generateMAC();

        // Pad payload if necessary
        const payloadBytes = payload.length;
        const paddedPayload = payloadBytes < this.MIN_PAYLOAD ?
            payload + '\0'.repeat(this.MIN_PAYLOAD - payloadBytes) :
            payload;

        // Calculate FCS (CRC32)
        const fcs = this.calculateCRC32(destMAC + srcMAC + paddedPayload);

        // Build complete frame
        const frame = {
            // Layer 1 - Physical
            preamble: this.PREAMBLE,
            sfd: this.SFD,

            // Layer 2 - Data Link
            destMAC: destMAC,
            srcMAC: srcMAC,
            etherType: '0800', // IPv4

            // Payload
            payload: payload,
            paddedPayload: paddedPayload,

            // Frame Check Sequence
            fcs: fcs,

            // Metadata
            payloadLength: payloadBytes,
            paddedLength: paddedPayload.length,
            totalFrameSize: 8 + 6 + 6 + 2 + paddedPayload.length + 4, // bytes
            padding: paddedPayload.length - payloadBytes
        };

        return frame;
    }

    /**
     * Get frame field details
     */
    getFrameFieldDetails() {
        return [{
                name: 'Preamble',
                size: '7 bytes',
                pattern: '10101010 × 7',
                purpose: 'Synchronization - allows receiver to lock onto bit stream',
                layer: 'Physical'
            },
            {
                name: 'Start Frame Delimiter (SFD)',
                size: '1 byte',
                pattern: '10101011',
                purpose: 'Marks the start of frame',
                layer: 'Physical'
            },
            {
                name: 'Destination MAC Address',
                size: '6 bytes',
                pattern: 'XX:XX:XX:XX:XX:XX',
                purpose: 'Target device hardware address',
                layer: 'Data Link'
            },
            {
                name: 'Source MAC Address',
                size: '6 bytes',
                pattern: 'XX:XX:XX:XX:XX:XX',
                purpose: 'Sender device hardware address',
                layer: 'Data Link'
            },
            {
                name: 'EtherType',
                size: '2 bytes',
                pattern: '0x0800 (IPv4), 0x86DD (IPv6)',
                purpose: 'Identifies the protocol encapsulated in payload',
                layer: 'Data Link'
            },
            {
                name: 'Payload',
                size: '46-1500 bytes',
                pattern: 'Variable',
                purpose: 'Actual data being transmitted',
                layer: 'Network/Transport/Application'
            },
            {
                name: 'Frame Check Sequence (FCS)',
                size: '4 bytes',
                pattern: 'CRC-32',
                purpose: 'Error detection - detects corruption in frame',
                layer: 'Data Link'
            }
        ];
    }

    /**
     * Visualize complete frame structure
     */
    visualizeFrame(payload) {
        const frame = this.createFrame(payload);
        let html = '<div class="output-section">';

        // Frame Overview
        html += '<h3>📊 Frame Overview</h3>';
        html += `<div class="binary-block">`;
        html += `<strong>Total Frame Size:</strong> ${frame.totalFrameSize} bytes<br>`;
        html += `<strong>Payload Size:</strong> ${frame.payloadLength} bytes<br>`;
        html += `<strong>Padding Added:</strong> ${frame.padding} bytes<br>`;
        html += `<strong>Frame Type:</strong> Ethernet II (DIX)<br>`;
        html += `<strong>Standard:</strong> IEEE 802.3`;
        html += `</div>`;

        // Frame Structure
        html += '<h3>🔧 Frame Structure</h3>';

        const fields = [
            { label: 'Preamble', value: frame.preamble.substr(0, 30) + '...', desc: '7 bytes - Synchronization pattern', size: '56 bits' },
            { label: 'SFD', value: frame.sfd, desc: '1 byte - Start Frame Delimiter', size: '8 bits' },
            { label: 'Destination MAC', value: frame.destMAC, desc: '6 bytes - Target address', size: '48 bits' },
            { label: 'Source MAC', value: frame.srcMAC, desc: '6 bytes - Sender address', size: '48 bits' },
            { label: 'EtherType', value: '0x' + frame.etherType, desc: '2 bytes - Protocol (0x0800 = IPv4)', size: '16 bits' },
            { label: 'Payload', value: frame.payload, desc: `${frame.payloadLength} bytes - Actual data`, size: `${frame.payloadLength * 8} bits` },
            { label: 'Padding', value: frame.padding > 0 ? `${frame.padding} zero bytes` : 'None', desc: 'Pad to minimum 46 bytes', size: `${frame.padding * 8} bits` },
            { label: 'FCS (CRC-32)', value: '0x' + frame.fcs, desc: '4 bytes - Frame Check Sequence', size: '32 bits' }
        ];

        fields.forEach(field => {
            html += `<div class="frame-field">`;
            html += `<div>`;
            html += `<div class="frame-field-label">${field.label}</div>`;
            html += `<div class="frame-field-desc">${field.desc} (${field.size})</div>`;
            html += `</div>`;
            html += `<div class="frame-field-value">${field.value}</div>`;
            html += `</div>`;
        });

        // Field Details Reference
        html += '<h3>📚 Field Details Reference</h3>';
        const details = this.getFrameFieldDetails();
        html += '<div class="binary-block">';
        html += '<table style="width:100%; border-collapse: collapse;">';
        html += '<tr style="background: #667eea; color: white;"><th style="padding:8px; text-align:left;">Field</th><th style="padding:8px;">Size</th><th style="padding:8px; text-align:left;">Purpose</th></tr>';

        details.forEach((field, idx) => {
            const bgColor = idx % 2 === 0 ? '#f8f9fa' : 'white';
            html += `<tr style="background: ${bgColor};">`;
            html += `<td style="padding:8px; font-weight:bold;">${field.name}</td>`;
            html += `<td style="padding:8px; text-align:center;">${field.size}</td>`;
            html += `<td style="padding:8px;">${field.purpose}</td>`;
            html += `</tr>`;
        });
        html += '</table>';
        html += '</div>';

        // Frame Transmission Order
        html += '<h3>➡️ Transmission Order</h3>';
        html += `<div class="binary-block">`;
        html += `<strong>Frames are transmitted in this order:</strong><br>`;
        html += `1. Preamble (7 bytes) → 2. SFD (1 byte) → 3. Dest MAC (6 bytes) → 4. Src MAC (6 bytes) →<br>`;
        html += `5. EtherType (2 bytes) → 6. Payload (46-1500 bytes) → 7. FCS (4 bytes)<br><br>`;
        html += `<strong>Note:</strong> Each byte is transmitted LSB (Least Significant Bit) first`;
        html += `</div>`;

        html += '</div>';
        return html;
    }
}

// Export for use in main app
if (typeof module !== 'undefined' && module.exports) {
    module.exports = EthernetFraming;
}