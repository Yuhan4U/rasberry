const fs = require("fs");
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, HeadingLevel, BorderStyle, WidthType,
  ShadingType, PageNumber, PageBreak, LevelFormat, ExternalHyperlink
} = require("docx");

const border = { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" };
const borders = { top: border, bottom: border, left: border, right: border };
const cellMargins = { top: 80, bottom: 80, left: 120, right: 120 };

const headerBg = { fill: "1B3A5C", type: ShadingType.CLEAR };
const altRowBg = { fill: "F0F5FA", type: ShadingType.CLEAR };
const headerTextStyle = { bold: true, color: "FFFFFF", font: "Arial", size: 22 };
const cellTextStyle = { font: "Arial", size: 20 };

function headerCell(text, width) {
  return new TableCell({
    borders, width: { size: width, type: WidthType.DXA }, shading: headerBg, margins: cellMargins,
    verticalAlign: "center",
    children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ ...headerTextStyle, text })] })]
  });
}

function cell(text, width, shading) {
  const opts = { borders, width: { size: width, type: WidthType.DXA }, margins: cellMargins, children: [new Paragraph({ children: [new TextRun({ ...cellTextStyle, text })] })] };
  if (shading) opts.shading = shading;
  return new TableCell(opts);
}

const doc = new Document({
  styles: {
    default: { document: { run: { font: "Arial", size: 22 } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 36, bold: true, font: "Arial", color: "1B3A5C" },
        paragraph: { spacing: { before: 360, after: 200 }, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 28, bold: true, font: "Arial", color: "2E75B6" },
        paragraph: { spacing: { before: 240, after: 160 }, outlineLevel: 1 } },
      { id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 24, bold: true, font: "Arial", color: "404040" },
        paragraph: { spacing: { before: 200, after: 120 }, outlineLevel: 2 } },
    ]
  },
  numbering: {
    config: [
      { reference: "bullets", levels: [{ level: 0, format: LevelFormat.BULLET, text: "-", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
      { reference: "steps", levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
    ]
  },
  sections: [
    // ========== COVER / TITLE PAGE ==========
    {
      properties: {
        page: {
          size: { width: 12240, height: 15840 },
          margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 }
        }
      },
      headers: {
        default: new Header({
          children: [new Paragraph({
            alignment: AlignmentType.RIGHT,
            children: [new TextRun({ text: "Raspberry Pi LED Controller", italics: true, color: "888888", size: 18, font: "Arial" })]
          })]
        })
      },
      footers: {
        default: new Footer({
          children: [new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [new TextRun({ text: "Page ", size: 18, font: "Arial", color: "888888" }), new TextRun({ children: [PageNumber.CURRENT], size: 18, font: "Arial", color: "888888" })]
          })]
        })
      },
      children: [
        new Paragraph({ spacing: { before: 3000 }, alignment: AlignmentType.CENTER, children: [] }),
        new Paragraph({
          alignment: AlignmentType.CENTER, spacing: { after: 200 },
          children: [new TextRun({ text: "CONNECTION DOCUMENT", bold: true, size: 52, font: "Arial", color: "1B3A5C" })]
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER, spacing: { after: 100 },
          children: [new TextRun({ text: "Raspberry Pi 3 Model B v1.2 - LED Controller", size: 28, font: "Arial", color: "555555" })]
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: "2E75B6", space: 8 } },
          spacing: { after: 400 },
          children: []
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER, spacing: { after: 100 },
          children: [new TextRun({ text: "Spring Boot + Pi4J + React + WebSocket", size: 24, font: "Arial", color: "666666" })]
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER, spacing: { after: 100 },
          children: [new TextRun({ text: "Version 1.0.0", size: 22, font: "Arial", color: "888888" })]
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [new TextRun({ text: "Date: March 2026", size: 22, font: "Arial", color: "888888" })]
        }),

        // ========== PAGE BREAK ==========
        new Paragraph({ children: [new PageBreak()] }),

        // ========== 1. PROJECT OVERVIEW ==========
        new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("1. Project Overview")] }),
        new Paragraph({
          spacing: { after: 200 },
          children: [new TextRun("This document describes the hardware and software connections for the Raspberry Pi LED Controller project. The system allows users to switch an LED on and off via a web-based React dashboard, communicating in real-time with the Raspberry Pi through WebSocket (STOMP over SockJS).")]
        }),

        // Architecture table
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("1.1 System Architecture")] }),
        new Table({
          width: { size: 9360, type: WidthType.DXA },
          columnWidths: [2340, 2340, 2340, 2340],
          rows: [
            new TableRow({ children: [
              headerCell("Layer", 2340), headerCell("Technology", 2340), headerCell("Port", 2340), headerCell("Role", 2340)
            ]}),
            new TableRow({ children: [
              cell("Frontend", 2340, altRowBg), cell("React 18", 2340, altRowBg), cell("3000 (dev) / 8080", 2340, altRowBg), cell("User Dashboard", 2340, altRowBg)
            ]}),
            new TableRow({ children: [
              cell("Transport", 2340), cell("STOMP / SockJS", 2340), cell("8080 (/ws)", 2340), cell("Real-time Comm", 2340)
            ]}),
            new TableRow({ children: [
              cell("Backend", 2340, altRowBg), cell("Spring Boot 3.2", 2340, altRowBg), cell("8080", 2340, altRowBg), cell("API + WebSocket", 2340, altRowBg)
            ]}),
            new TableRow({ children: [
              cell("GPIO", 2340), cell("Pi4J v2.4 / pigpio", 2340), cell("N/A", 2340), cell("Hardware Control", 2340)
            ]}),
          ]
        }),

        new Paragraph({ children: [new PageBreak()] }),

        // ========== 2. HARDWARE CONNECTION ==========
        new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("2. Hardware Connection")] }),

        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("2.1 Components Required")] }),
        new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun("Raspberry Pi 3 Model B v1.2")] }),
        new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun("1x LED (any color - red, green, yellow)")] }),
        new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun("1x 330\u03A9 Resistor (to limit current and protect the LED)")] }),
        new Paragraph({ numbering: { reference: "bullets", level: 0 }, spacing: { after: 200 }, children: [new TextRun("2x Jumper wires (male-to-female)")] }),

        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("2.2 GPIO Pin Assignment")] }),
        new Table({
          width: { size: 9360, type: WidthType.DXA },
          columnWidths: [1872, 1872, 1872, 1872, 1872],
          rows: [
            new TableRow({ children: [
              headerCell("Signal", 1872), headerCell("GPIO #", 1872), headerCell("Physical Pin", 1872), headerCell("Direction", 1872), headerCell("Connected To", 1872)
            ]}),
            new TableRow({ children: [
              cell("LED Control", 1872, altRowBg), cell("GPIO 17", 1872, altRowBg), cell("Pin 11", 1872, altRowBg), cell("OUTPUT", 1872, altRowBg), cell("330\u03A9 Resistor", 1872, altRowBg)
            ]}),
            new TableRow({ children: [
              cell("Ground", 1872), cell("GND", 1872), cell("Pin 6", 1872), cell("N/A", 1872), cell("LED Cathode (-)", 1872)
            ]}),
          ]
        }),

        new Paragraph({ spacing: { before: 300 }, heading: HeadingLevel.HEADING_2, children: [new TextRun("2.3 Wiring Diagram")] }),
        new Paragraph({
          spacing: { after: 100 },
          children: [new TextRun({ text: "Connect the components as follows:", size: 22 })]
        }),

        // Wiring diagram as styled table
        new Table({
          width: { size: 9360, type: WidthType.DXA },
          columnWidths: [9360],
          rows: [
            new TableRow({ children: [
              new TableCell({
                borders, width: { size: 9360, type: WidthType.DXA },
                shading: { fill: "F8F9FA", type: ShadingType.CLEAR },
                margins: { top: 200, bottom: 200, left: 300, right: 300 },
                children: [
                  new Paragraph({ spacing: { after: 80 }, children: [new TextRun({ text: "GPIO 17 (Pin 11)", bold: true, font: "Consolas", size: 22, color: "2E75B6" })] }),
                  new Paragraph({ spacing: { after: 80 }, children: [new TextRun({ text: "      |", font: "Consolas", size: 22 })] }),
                  new Paragraph({ spacing: { after: 80 }, children: [new TextRun({ text: "      v", font: "Consolas", size: 22 })] }),
                  new Paragraph({ spacing: { after: 80 }, children: [new TextRun({ text: " [330\u03A9 Resistor]", font: "Consolas", size: 22, color: "D4760A" })] }),
                  new Paragraph({ spacing: { after: 80 }, children: [new TextRun({ text: "      |", font: "Consolas", size: 22 })] }),
                  new Paragraph({ spacing: { after: 80 }, children: [new TextRun({ text: "      v", font: "Consolas", size: 22 })] }),
                  new Paragraph({ spacing: { after: 80 }, children: [new TextRun({ text: "  LED Anode (+)", font: "Consolas", size: 22, color: "00AA00" })] }),
                  new Paragraph({ spacing: { after: 80 }, children: [new TextRun({ text: "      |", font: "Consolas", size: 22 })] }),
                  new Paragraph({ spacing: { after: 80 }, children: [new TextRun({ text: "      v", font: "Consolas", size: 22 })] }),
                  new Paragraph({ spacing: { after: 80 }, children: [new TextRun({ text: "  LED Cathode (-)", font: "Consolas", size: 22, color: "CC0000" })] }),
                  new Paragraph({ spacing: { after: 80 }, children: [new TextRun({ text: "      |", font: "Consolas", size: 22 })] }),
                  new Paragraph({ spacing: { after: 80 }, children: [new TextRun({ text: "      v", font: "Consolas", size: 22 })] }),
                  new Paragraph({ children: [new TextRun({ text: "  GND (Pin 6)", bold: true, font: "Consolas", size: 22, color: "555555" })] }),
                ]
              })
            ]})
          ]
        }),

        new Paragraph({ spacing: { before: 200 }, heading: HeadingLevel.HEADING_2, children: [new TextRun("2.4 Important Notes")] }),
        new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "Always use a 330\u03A9 resistor. ", bold: true }), new TextRun("Connecting the LED directly to GPIO without a resistor can damage both the LED and the Raspberry Pi.")] }),
        new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "Check LED polarity. ", bold: true }), new TextRun("The longer leg is the anode (+), the shorter leg is the cathode (-).")] }),
        new Paragraph({ numbering: { reference: "bullets", level: 0 }, spacing: { after: 200 }, children: [new TextRun({ text: "GPIO 17 outputs 3.3V ", bold: true }), new TextRun("when set to HIGH, which is sufficient to drive a standard LED through a 330\u03A9 resistor.")] }),

        new Paragraph({ children: [new PageBreak()] }),

        // ========== 3. SOFTWARE CONNECTION ==========
        new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("3. Software Connection")] }),

        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("3.1 WebSocket Connection Flow")] }),
        new Paragraph({ spacing: { after: 200 }, children: [new TextRun("The React dashboard communicates with the Spring Boot backend via STOMP protocol over SockJS WebSocket.")] }),

        new Table({
          width: { size: 9360, type: WidthType.DXA },
          columnWidths: [1560, 2600, 2600, 2600],
          rows: [
            new TableRow({ children: [
              headerCell("Step", 1560), headerCell("Source", 2600), headerCell("Destination", 2600), headerCell("Description", 2600)
            ]}),
            new TableRow({ children: [
              cell("1", 1560, altRowBg), cell("React App", 2600, altRowBg), cell("Backend /ws", 2600, altRowBg), cell("SockJS handshake + STOMP CONNECT", 2600, altRowBg)
            ]}),
            new TableRow({ children: [
              cell("2", 1560), cell("React App", 2600), cell("/topic/led-state", 2600), cell("SUBSCRIBE to LED state updates", 2600)
            ]}),
            new TableRow({ children: [
              cell("3", 1560, altRowBg), cell("React App", 2600, altRowBg), cell("/app/led/state", 2600, altRowBg), cell("Request current LED state", 2600, altRowBg)
            ]}),
            new TableRow({ children: [
              cell("4", 1560), cell("React App", 2600), cell("/app/led/{command}", 2600), cell("Send on / off / toggle command", 2600)
            ]}),
            new TableRow({ children: [
              cell("5", 1560, altRowBg), cell("Backend", 2600, altRowBg), cell("Pi4J / GPIO 17", 2600, altRowBg), cell("Set pin HIGH or LOW", 2600, altRowBg)
            ]}),
            new TableRow({ children: [
              cell("6", 1560), cell("Backend", 2600), cell("/topic/led-state", 2600), cell("Broadcast new state to all clients", 2600)
            ]}),
          ]
        }),

        new Paragraph({ spacing: { before: 300 }, heading: HeadingLevel.HEADING_2, children: [new TextRun("3.2 WebSocket Endpoints")] }),
        new Table({
          width: { size: 9360, type: WidthType.DXA },
          columnWidths: [2340, 1560, 2730, 2730],
          rows: [
            new TableRow({ children: [
              headerCell("Endpoint", 2340), headerCell("Type", 1560), headerCell("Direction", 2730), headerCell("Purpose", 2730)
            ]}),
            new TableRow({ children: [
              cell("/ws", 2340, altRowBg), cell("SockJS", 1560, altRowBg), cell("Client \u2192 Server", 2730, altRowBg), cell("WebSocket connection URL", 2730, altRowBg)
            ]}),
            new TableRow({ children: [
              cell("/app/led/on", 2340), cell("STOMP", 1560), cell("Client \u2192 Server", 2730), cell("Turn LED ON", 2730)
            ]}),
            new TableRow({ children: [
              cell("/app/led/off", 2340, altRowBg), cell("STOMP", 1560, altRowBg), cell("Client \u2192 Server", 2730, altRowBg), cell("Turn LED OFF", 2730, altRowBg)
            ]}),
            new TableRow({ children: [
              cell("/app/led/toggle", 2340), cell("STOMP", 1560), cell("Client \u2192 Server", 2730), cell("Toggle LED state", 2730)
            ]}),
            new TableRow({ children: [
              cell("/app/led/state", 2340, altRowBg), cell("STOMP", 1560, altRowBg), cell("Client \u2192 Server", 2730, altRowBg), cell("Request current state", 2730, altRowBg)
            ]}),
            new TableRow({ children: [
              cell("/topic/led-state", 2340), cell("STOMP", 1560), cell("Server \u2192 Clients", 2730), cell("Broadcast state updates", 2730)
            ]}),
          ]
        }),

        new Paragraph({ spacing: { before: 300 }, heading: HeadingLevel.HEADING_2, children: [new TextRun("3.3 REST API Endpoint")] }),
        new Table({
          width: { size: 9360, type: WidthType.DXA },
          columnWidths: [1560, 3120, 4680],
          rows: [
            new TableRow({ children: [
              headerCell("Method", 1560), headerCell("URL", 3120), headerCell("Description", 4680)
            ]}),
            new TableRow({ children: [
              cell("GET", 1560, altRowBg), cell("/api/led/state", 3120, altRowBg), cell("Returns current LED state as JSON { on: boolean, timestamp: string }", 4680, altRowBg)
            ]}),
          ]
        }),

        new Paragraph({ spacing: { before: 300 }, heading: HeadingLevel.HEADING_2, children: [new TextRun("3.4 Message Format (JSON)")] }),
        new Table({
          width: { size: 9360, type: WidthType.DXA },
          columnWidths: [9360],
          rows: [
            new TableRow({ children: [
              new TableCell({
                borders, width: { size: 9360, type: WidthType.DXA },
                shading: { fill: "F8F9FA", type: ShadingType.CLEAR },
                margins: { top: 150, bottom: 150, left: 300, right: 300 },
                children: [
                  new Paragraph({ spacing: { after: 60 }, children: [new TextRun({ text: "LedState Response:", bold: true, font: "Arial", size: 20 })] }),
                  new Paragraph({ spacing: { after: 40 }, children: [new TextRun({ text: "{", font: "Consolas", size: 20 })] }),
                  new Paragraph({ spacing: { after: 40 }, children: [new TextRun({ text: '  "on": true,', font: "Consolas", size: 20, color: "2E75B6" })] }),
                  new Paragraph({ spacing: { after: 40 }, children: [new TextRun({ text: '  "timestamp": "2026-03-08 16:22:40"', font: "Consolas", size: 20, color: "2E75B6" })] }),
                  new Paragraph({ children: [new TextRun({ text: "}", font: "Consolas", size: 20 })] }),
                ]
              })
            ]})
          ]
        }),

        new Paragraph({ children: [new PageBreak()] }),

        // ========== 4. PROJECT FILE STRUCTURE ==========
        new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("4. Project File Structure")] }),

        new Table({
          width: { size: 9360, type: WidthType.DXA },
          columnWidths: [4680, 4680],
          rows: [
            new TableRow({ children: [headerCell("File Path", 4680), headerCell("Purpose", 4680)] }),
            new TableRow({ children: [cell("backend/pom.xml", 4680, altRowBg), cell("Maven config with Spring Boot + Pi4J deps", 4680, altRowBg)] }),
            new TableRow({ children: [cell("backend/.../LedControllerApplication.java", 4680), cell("Spring Boot entry point", 4680)] }),
            new TableRow({ children: [cell("backend/.../config/WebSocketConfig.java", 4680, altRowBg), cell("STOMP/SockJS WebSocket configuration", 4680, altRowBg)] }),
            new TableRow({ children: [cell("backend/.../model/LedState.java", 4680), cell("LED state DTO (on + timestamp)", 4680)] }),
            new TableRow({ children: [cell("backend/.../service/LedService.java", 4680, altRowBg), cell("GPIO control via Pi4J with mock mode", 4680, altRowBg)] }),
            new TableRow({ children: [cell("backend/.../controller/LedWebSocketController.java", 4680), cell("WebSocket + REST endpoints", 4680)] }),
            new TableRow({ children: [cell("backend/.../application.properties", 4680, altRowBg), cell("Server port + mock mode toggle", 4680, altRowBg)] }),
            new TableRow({ children: [cell("frontend/src/App.jsx", 4680), cell("React dashboard with WebSocket client", 4680)] }),
            new TableRow({ children: [cell("frontend/src/App.css", 4680, altRowBg), cell("Dark-themed responsive styling", 4680, altRowBg)] }),
          ]
        }),

        new Paragraph({ children: [new PageBreak()] }),

        // ========== 5. SETUP INSTRUCTIONS ==========
        new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("5. Setup & Deployment")] }),

        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("5.1 Prerequisites")] }),
        new Table({
          width: { size: 9360, type: WidthType.DXA },
          columnWidths: [3120, 3120, 3120],
          rows: [
            new TableRow({ children: [headerCell("Software", 3120), headerCell("Version", 3120), headerCell("Install Command", 3120)] }),
            new TableRow({ children: [cell("Java JDK", 3120, altRowBg), cell("17 or higher", 3120, altRowBg), cell("sudo apt install openjdk-17-jdk", 3120, altRowBg)] }),
            new TableRow({ children: [cell("Maven", 3120), cell("3.6+", 3120), cell("sudo apt install maven", 3120)] }),
            new TableRow({ children: [cell("Node.js", 3120, altRowBg), cell("18+", 3120, altRowBg), cell("sudo apt install nodejs npm", 3120, altRowBg)] }),
            new TableRow({ children: [cell("pigpio", 3120), cell("Latest", 3120), cell("sudo apt install pigpio", 3120)] }),
          ]
        }),

        new Paragraph({ spacing: { before: 300 }, heading: HeadingLevel.HEADING_2, children: [new TextRun("5.2 Steps to Run on Raspberry Pi")] }),
        new Paragraph({ numbering: { reference: "steps", level: 0 }, children: [new TextRun({ text: "Start pigpio daemon: ", bold: true }), new TextRun("sudo pigpiod")] }),
        new Paragraph({ numbering: { reference: "steps", level: 0 }, children: [new TextRun({ text: "Set mock mode to false: ", bold: true }), new TextRun("Edit application.properties \u2192 led.mock-mode=false")] }),
        new Paragraph({ numbering: { reference: "steps", level: 0 }, children: [new TextRun({ text: "Build backend: ", bold: true }), new TextRun("cd backend && mvn clean package")] }),
        new Paragraph({ numbering: { reference: "steps", level: 0 }, children: [new TextRun({ text: "Build frontend: ", bold: true }), new TextRun("cd frontend && npm install && npm run build")] }),
        new Paragraph({ numbering: { reference: "steps", level: 0 }, children: [new TextRun({ text: "Copy frontend build: ", bold: true }), new TextRun("cp -r frontend/build/* backend/src/main/resources/static/")] }),
        new Paragraph({ numbering: { reference: "steps", level: 0 }, children: [new TextRun({ text: "Rebuild backend: ", bold: true }), new TextRun("cd backend && mvn clean package")] }),
        new Paragraph({ numbering: { reference: "steps", level: 0 }, children: [new TextRun({ text: "Run: ", bold: true }), new TextRun("sudo java -jar backend/target/raspberry-pi-led-controller-1.0.0.jar")] }),
        new Paragraph({ numbering: { reference: "steps", level: 0 }, spacing: { after: 200 }, children: [new TextRun({ text: "Open dashboard: ", bold: true }), new TextRun("http://<pi-ip>:8080")] }),

        new Paragraph({ spacing: { before: 200 }, heading: HeadingLevel.HEADING_2, children: [new TextRun("5.3 Simulator Mode (Windows/Mac)")] }),
        new Paragraph({
          spacing: { after: 200 },
          children: [new TextRun("Set "), new TextRun({ text: "led.mock-mode=true", bold: true }), new TextRun(" in application.properties. The backend simulates GPIO behavior in software, logging state changes to the console. The React dashboard works identically, showing real-time LED state via WebSocket.")]
        }),

        // ========== 6. TROUBLESHOOTING ==========
        new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("6. Troubleshooting")] }),
        new Table({
          width: { size: 9360, type: WidthType.DXA },
          columnWidths: [3120, 3120, 3120],
          rows: [
            new TableRow({ children: [headerCell("Issue", 3120), headerCell("Cause", 3120), headerCell("Solution", 3120)] }),
            new TableRow({ children: [cell("Dashboard shows Disconnected", 3120, altRowBg), cell("Backend not running or CORS blocked", 3120, altRowBg), cell("Ensure backend is running on port 8080", 3120, altRowBg)] }),
            new TableRow({ children: [cell("LED does not light up", 3120), cell("Wrong wiring or GPIO not initialized", 3120), cell("Check wiring polarity; ensure pigpiod is running", 3120)] }),
            new TableRow({ children: [cell("GPIO initialization failed", 3120, altRowBg), cell("pigpio daemon not started", 3120, altRowBg), cell("Run: sudo pigpiod", 3120, altRowBg)] }),
            new TableRow({ children: [cell("Permission denied on GPIO", 3120), cell("Java not run with sudo", 3120), cell("Run jar with: sudo java -jar ...", 3120)] }),
            new TableRow({ children: [cell("WebSocket connection refused", 3120, altRowBg), cell("Firewall blocking port 8080", 3120, altRowBg), cell("sudo ufw allow 8080", 3120, altRowBg)] }),
          ]
        }),
      ]
    }
  ]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync("C:/Yuhan/raspberry-pi-led/backend/doc/Connection_Document.docx", buffer);
  console.log("Connection_Document.docx created successfully!");
});
