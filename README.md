# 10 Gigabit Ethernet Implementation

## 📋 Project Overview

This project implements a comprehensive simulation of **10 Gigabit Ethernet (10GbE)** networking concepts, covering all major components from physical layer encoding to network timing calculations.

### Components Implemented

1. **64b/66b Line Encoding** - IEEE 802.3ae Clause 49
2. **Ethernet Frame Structure** - IEEE 802.3 Format
3. **NRZ-I Modulation** - Physical Layer Signaling
4. **4-Lane Multiplexing** - 10GBASE-R Architecture
5. **Network Diameter Calculations** - Timing & Propagation

---

## 🚀 Quick Start

### Prerequisites
- Modern web browser (Chrome, Firefox, Edge, Safari)
- VS Code (recommended) with Live Server extension
- No additional installations required!

### Installation Steps

1. **Download/Clone the project**
```bash
git clone <your-repo> OR extract the ZIP file
cd 10G-Ethernet-Project
```

2. **Open in VS Code**
```bash
code .
```

3. **Run with Live Server**
   - Right-click on `index.html`
   - Select "Open with Live Server"
   - Browser will automatically open

4. **Alternative: Direct Browser**
   - Simply double-click `index.html`
   - Works in any modern browser

---

## 📁 Project Structure

```
10G-Ethernet-Project/
│
├── index.html              # Main HTML interface
├── styles.css              # Styling and layout
├── app.js                  # Main application controller
│
├── src/                    # Source modules
│   ├── encoder.js          # 64b/66b encoding
│   ├── framing.js          # Ethernet frame structure
│   ├── modulation.js       # NRZ-I modulation
│   ├── multiplexing.js     # 4-lane multiplexing
│   └── network.js          # Network diameter calculations
│
├── README.md               # This file
└── presentation.md         # Presentation guide
```

---

## 🔧 Component Details

### 1. 64b/66b Line Encoding

**Purpose:** Efficient encoding scheme for 10G Ethernet

**Features:**
- Converts 64-bit data blocks → 66-bit encoded blocks
- Adds 2-bit sync header (01=data, 10=control)
- 97% efficiency (better than 8b/10b at 80%)
- Ensures DC balance and clock recovery

**Implementation:** `src/encoder.js`

**Key Functions:**
```javascript
encode(data)          // Encode string to 66-bit blocks
decode(encodedBlocks) // Decode back to original
getEncodingStats()    // Get efficiency metrics
```

---

### 2. Ethernet Frame Structure

**Purpose:** IEEE 802.3 compliant frame format

**Frame Components:**
- **Preamble:** 7 bytes (synchronization)
- **SFD:** 1 byte (start frame delimiter)
- **Dest MAC:** 6 bytes (destination address)
- **Src MAC:** 6 bytes (source address)
- **EtherType:** 2 bytes (protocol identifier)
- **Payload:** 46-1500 bytes (data)
- **FCS:** 4 bytes (CRC-32 checksum)

**Implementation:** `src/framing.js`

**Key Functions:**
```javascript
createFrame(payload)       // Create complete frame
calculateCRC32(data)       // Generate FCS
getFrameFieldDetails()     // Get field specifications
```

---

### 3. NRZ-I Modulation

**Purpose:** Line coding for physical transmission

**Characteristics:**
- **'1' bit:** Signal transition (change level)
- **'0' bit:** No transition (maintain level)
- Better clock recovery than standard NRZ
- Self-clocking on transitions

**Implementation:** `src/modulation.js`

**Key Functions:**
```javascript
modulate(binaryData)          // Convert to NRZ-I signal
demodulate(signal)            // Convert back to binary
compareModulations()          // NRZ vs NRZ-I comparison
```

---

### 4. 4-Lane Multiplexing

**Purpose:** Parallel transmission across multiple lanes

**Configuration:**
- **4 lanes** × **3.125 Gbps** each (encoded)
- **Total:** 10.3125 Gbps with 64b/66b overhead
- **Effective:** 10 Gbps data rate
- Round-robin bit distribution

**Implementation:** `src/multiplexing.js`

**Key Functions:**
```javascript
multiplex(signal)       // Distribute across lanes
demultiplex(lanes)      // Recombine lanes
getLaneStatistics()     // Per-lane analysis
```

---

### 5. Network Diameter Calculations

**Purpose:** Timing and propagation analysis

**Metrics Calculated:**
- Propagation delay
- Transmission delay
- Round-trip time (RTT)
- Bits in flight
- Bandwidth-delay product

**Standards Supported:**
- **10GBASE-SR:** 300m (multimode fiber)
- **10GBASE-LR:** 10km (single-mode fiber)
- **10GBASE-ER:** 40km (single-mode fiber)
- **10GBASE-T:** 100m (Cat6a copper)

**Implementation:** `src/network.js`

**Key Functions:**
```javascript
calculatePropagationDelay()   // Distance/speed
calculateTransmissionDelay()  // Frame size/bit rate
calculateRTT()                // Round-trip time
calculateMaxDiameter()        // For given standard
```

---

## 💻 Usage Guide

### Basic Usage

1. **Enter Data**
   - Type any text in the input field
   - Example: "Hello10GEthernet"

2. **Run Simulation**
   - Click "Run Simulation" button
   - All components process the data

3. **Explore Tabs**
   - **Encoding:** See 64b/66b blocks
   - **Framing:** View Ethernet frame
   - **Modulation:** Watch NRZ-I signal
   - **Multiplexing:** See lane distribution
   - **Diameter:** Check network metrics

### Advanced Usage

**Download Code:**
- Click "Download All Code" button
- Get complete source code package
- Extract and use for reference

**Browser Console:**
- Press F12 to open developer tools
- Access debug modules:
```javascript
window.debugModules.encoder.encode("test")
window.debugModules.network.calculateNetworkMetrics(5000)
```

---

## 📊 Technical Specifications

### Performance Metrics

| Metric | Value |
|--------|-------|
| Data Rate | 10 Gbps |
| Encoded Rate | 10.3125 Gbps |
| Encoding Efficiency | 97% |
| Lane Rate | 3.125 Gbps |
| Number of Lanes | 4 |
| Bit Period | 0.097 ns |

### Standards Compliance

- **IEEE 802.3ae** - 10 Gigabit Ethernet
- **Clause 49** - 64b/66b PCS
- **Clause 3** - MAC Frame Format
- **Clause 48/49** - Physical Layer Specifications

---

## 🎓 Educational Value

### Learning Objectives

Students will understand:
1. How encoding improves signal transmission
2. Ethernet frame structure and purpose of each field
3. Physical layer modulation techniques
4. Multiplexing for higher bandwidth
5. Network timing and distance limitations

### Key Concepts

- **Line Coding:** Converting data for transmission
- **Frame Encapsulation:** Adding headers and trailers
- **Signal Modulation:** Representing bits as physical signals
- **Parallel Transmission:** Using multiple lanes
- **Network Timing:** Propagation vs transmission delay

---

## 🔍 Troubleshooting

### Common Issues

**1. Page doesn't load properly**
- Solution: Check all file paths are correct
- Ensure all JS files are in `src/` folder

**2. Simulation doesn't run**
- Solution: Check browser console (F12) for errors
- Ensure all modules are loaded

**3. Tabs don't switch**
- Solution: Verify app.js is loaded after all modules

**4. Download button not working**
- Solution: Check if popup blockers are enabled

---

## 📚 References

### Standards Documents
- IEEE 802.3ae-2002: 10 Gigabit Ethernet
- IEEE 802.3-2018: Ethernet Standard

### Useful Resources
- [IEEE 802.3 Working Group](https://www.ieee802.org/3/)
- [10 Gigabit Ethernet Alliance](http://www.10gea.org/)
- [Fiber Optic Association](https://www.thefoa.org/)

---

## 🤝 Contributing

This is an educational project. Suggestions for improvements:
- Add more 10G standards (10GBASE-T, CX4, etc.)
- Implement error detection/correction
- Add packet loss simulation
- Create performance benchmarking

---

## 👨‍🎓 Author Information

**Course:** Computer Networks  
**Topic:** 10 Gigabit Ethernet Implementation  
**Concepts:** Encoding, Framing, Modulation, Multiplexing, Network Diameter

---

## 📄 License

This project is created for educational purposes as part of a Computer Networks course assignment.

---

## 🆘 Support

For questions or issues:
1. Check browser console for errors
2. Verify all files are in correct locations
3. Ensure using a modern web browser
4. Review code comments for detailed explanations

---

## 🎯 Next Steps

### For Presentation:
1. Explain each concept theoretically
2. Demonstrate the simulator live
3. Show generated visualizations
4. Discuss real-world applications

### For Extension:
1. Add more encoding schemes (8b/10b, 128b/130b)
2. Implement WDM (Wavelength Division Multiplexing)
3. Add network topology simulations
4. Create performance comparison tools

---

## ✅ Checklist for Submission

- [ ] All code files present
- [ ] Project runs successfully
- [ ] Documentation complete
- [ ] Comments in code
- [ ] Presentation prepared
- [ ] Demo tested
- [ ] Screenshots/outputs collected

---

**Good luck with your presentation! 🚀**