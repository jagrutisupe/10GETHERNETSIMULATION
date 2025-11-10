/**
 * 64b/66b Line Encoding Implementation
 * IEEE 802.3ae Clause 49
 * 
 * Converts 64-bit data blocks into 66-bit blocks by adding a 2-bit sync header
 * Sync headers: 01 = Data block, 10 = Control block
 */

class Encoder64b66b {
    constructor() {
        this.SYNC_DATA = '01';
        this.SYNC_CONTROL = '10';
    }

    /**
     * Convert string to binary representation
     */
    stringToBinary(data) {
        return data.split('').map(char =>
            char.charCodeAt(0).toString(2).padStart(8, '0')
        ).join('');
    }

    /**
     * Encode data using 64b/66b encoding
     */
    encode(data) {
        // Convert input to binary
        const binary = this.stringToBinary(data);

        const encodedBlocks = [];
        const blockInfo = [];

        // Process in 64-bit blocks
        for (let i = 0; i < binary.length; i += 64) {
            // Extract 64-bit block (pad if necessary)
            const block = binary.substr(i, 64).padEnd(64, '0');

            // Add sync header (01 for data)
            const encodedBlock = this.SYNC_DATA + block;

            encodedBlocks.push(encodedBlock);
            blockInfo.push({
                blockNumber: Math.floor(i / 64) + 1,
                syncHeader: this.SYNC_DATA,
                dataBlock: block,
                encoded: encodedBlock,
                length: 66
            });
        }

        return {
            originalBinary: binary,
            encodedBlocks: encodedBlocks,
            blockInfo: blockInfo,
            inputLength: data.length,
            outputLength: encodedBlocks.length * 66,
            efficiency: ((encodedBlocks.length * 64) / (encodedBlocks.length * 66) * 100).toFixed(2)
        };
    }

    /**
     * Decode 66-bit blocks back to 64-bit data
     */
    decode(encodedBlocks) {
        const decodedBlocks = [];

        encodedBlocks.forEach(block => {
            // Extract sync header
            const syncHeader = block.substr(0, 2);
            // Extract data (remove sync header)
            const dataBlock = block.substr(2);

            decodedBlocks.push(dataBlock);
        });

        return decodedBlocks.join('');
    }

    /**
     * Generate detailed encoding statistics
     */
    getEncodingStats(data) {
        const encoded = this.encode(data);

        return {
            inputBytes: data.length,
            inputBits: data.length * 8,
            outputBits: encoded.encodedBlocks.length * 66,
            numberOfBlocks: encoded.encodedBlocks.length,
            efficiency: encoded.efficiency + '%',
            overhead: (((encoded.encodedBlocks.length * 66) - (data.length * 8)) / (data.length * 8) * 100).toFixed(2) + '%',
            encoding: '64b/66b',
            standard: 'IEEE 802.3ae Clause 49'
        };
    }

    /**
     * Visualize encoding with detailed breakdown
     */
    visualizeEncoding(data) {
        const result = this.encode(data);
        let html = '<div class="output-section">';

        // Original Data
        html += '<h3>📥 Original Input</h3>';
        html += `<div class="binary-block"><strong>Text:</strong> ${data}</div>`;
        html += `<div class="binary-block"><strong>Binary:</strong> ${result.originalBinary.match(/.{1,8}/g).join(' ')}</div>`;

        // Encoding Statistics
        html += '<h3>📊 Encoding Statistics</h3>';
        const stats = this.getEncodingStats(data);
        html += `<div class="binary-block">`;
        html += `<strong>Input:</strong> ${stats.inputBytes} bytes (${stats.inputBits} bits)<br>`;
        html += `<strong>Output:</strong> ${result.encodedBlocks.length} blocks (${stats.outputBits} bits)<br>`;
        html += `<strong>Efficiency:</strong> ${stats.efficiency}<br>`;
        html += `<strong>Overhead:</strong> ${stats.overhead}`;
        html += `</div>`;

        // Encoded Blocks
        html += '<h3>📦 Encoded 66-bit Blocks</h3>';
        result.blockInfo.slice(0, 5).forEach((block, index) => {
            html += `<div class="binary-block">`;
            html += `<strong>Block ${block.blockNumber}:</strong> `;
            html += `<span class="sync-header">${block.syncHeader}</span>`;
            html += `<span class="payload-data">${block.dataBlock}</span><br>`;
            html += `<small>↳ Sync: ${block.syncHeader} (Data Block) | Payload: 64 bits | Total: 66 bits</small>`;
            html += `</div>`;
        });

        if (result.blockInfo.length > 5) {
            html += `<div class="binary-block"><em>... and ${result.blockInfo.length - 5} more blocks</em></div>`;
        }

        // Technical Details
        html += '<h3>🔧 Technical Details</h3>';
        html += `<div class="binary-block">`;
        html += `<strong>Encoding Scheme:</strong> 64b/66b Line Coding<br>`;
        html += `<strong>Standard:</strong> IEEE 802.3ae Clause 49<br>`;
        html += `<strong>Sync Headers:</strong> 01 (Data) / 10 (Control)<br>`;
        html += `<strong>Purpose:</strong> DC balance, clock recovery, error detection<br>`;
        html += `<strong>Advantages:</strong> 97% efficient (vs 8b/10b at 80%), better for 10G speeds`;
        html += `</div>`;

        html += '</div>';
        return html;
    }
}

// Export for use in main app
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Encoder64b66b;
}