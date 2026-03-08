# Raspberry Pi LED Controller

Control an LED on your Raspberry Pi 3 Model B v1.2 via a React web dashboard using WebSocket.

## Wiring Diagram

```
Raspberry Pi 3 GPIO Header
┌─────────────────────┐
│  (Pin 1)  3.3V  [●] │ [●] 5V       (Pin 2)
│  (Pin 3)  SDA   [●] │ [●] 5V       (Pin 4)
│  (Pin 5)  SCL   [●] │ [●] GND ←──┐ (Pin 6)
│  (Pin 7)  GPIO4 [●] │ [●] TXD     │ (Pin 8)
│  (Pin 9)  GND   [●] │ [●] RXD     │ (Pin 10)
│  (Pin 11) GPIO17[●]─┤ [●] GPIO18  │ (Pin 12)
│           ↓     ... │              │
│      330Ω Resistor   │              │
│           ↓          │              │
│      LED (Anode +)   │              │
│           ↓          │              │
│      LED (Cathode -)─┼──────────────┘
└─────────────────────┘

Connection:
  GPIO 17 (Pin 11) → 330Ω Resistor → LED Anode (+) → LED Cathode (-) → GND (Pin 6)
```

## Prerequisites

- Raspberry Pi 3 Model B v1.2 with Raspbian/Raspberry Pi OS
- Java 17+ (`sudo apt install openjdk-17-jdk`)
- Maven (`sudo apt install maven`)
- Node.js 18+ and npm (`sudo apt install nodejs npm`)
- pigpio daemon running (`sudo pigpiod`)

## Setup & Run

### 1. Start pigpio daemon (required for GPIO)
```bash
sudo pigpiod
```

### 2. Build & run the backend
```bash
cd backend
mvn clean package
sudo java -jar target/raspberry-pi-led-controller-1.0.0.jar
```
> **Note:** `sudo` is required for GPIO access.

### 3. Build & run the frontend
```bash
cd frontend
npm install
npm start
```

### 4. Open the dashboard
Open your browser and go to:
- From the Pi: `http://localhost:3000`
- From another device on the same network: `http://<pi-ip-address>:3000`

Find your Pi's IP with: `hostname -I`

## Development (Non-Pi Machine)

Set mock mode in `backend/src/main/resources/application.properties`:
```properties
led.mock-mode=true
```

This lets you develop and test without actual GPIO hardware.

## Production Deployment

Build the React app and serve it from Spring Boot:
```bash
cd frontend
npm run build
cp -r build/* ../backend/src/main/resources/static/
cd ../backend
mvn clean package
sudo java -jar target/raspberry-pi-led-controller-1.0.0.jar
```
Then access everything at `http://<pi-ip>:8080`.
