# Medily — Premium Interactive Pharmacy Web App

Medily is a premium digital pharmacy web portal featuring a dual-panel design: a product branding overview on the left and a fully interactive, simulated 3D smartphone prototype running the pharmacy dashboard application on the right.

![Medily Mockup Preview](assets/pharmacy_app_mockup.png)

## Key Features

1. **3D Interactive Device Gyroscope**: The smartphone frame rotates and angles in 3D space according to your cursor hover position, dynamically adjusting reflections and cast shadow vectors.
2. **Pill Tracker & Adherence Ring**: Track daily dosage adherence with interactive checkboxes. Toggling completion recalculates the adherence percentage and animates the custom SVG circular progress ring.
3. **Secure Prescription Upload**: Simulates a secure, multi-phase document scan and insurer database lookup. Successful verification dynamically appends the new medication profile and tracks active refills.
4. **Interactive Co-Pay Checkout**: A dynamic shopping cart drawer calculates prices, applies an 85% insurance coverage co-pay reduction, adds tax, and runs a mock payment processing sequence.
5. **Flippable Insurance ID Card**: Tapping the digital insurance card in the Account view triggers a 3D flip animation to reveal backend pharmacy coverage credentials (RxBIN, PCN, GRP).
6. **24/7 Pharmacist Chat**: Speak with a simulated clinical pharmacist using quick-prompt inquiry buttons or custom messages.

## Tech Stack

- **Markup & Structure**: HTML5 Semantic Elements
- **Styling**: Custom CSS3 Variable System, Flexbox, CSS Grid, and 3D Transforms
- **Interactions**: Vanilla JavaScript ES6
- **Graphics & Icons**: Lucide Icons & Unsplash HD Assets
- **Audio synthesis**: Web Audio API Sound Oscillators (no external audio assets required)

## Getting Started

1. Clone this repository:
   ```bash
   git clone https://github.com/mainakdatta2004-ops/medily-pharmacy-app.git
   cd medily-pharmacy-app
   ```

2. Start a local HTTP server:
   ```bash
   # Using Python 3
   python3 -m http.server 8080
   
   # Or using Node.js
   npx serve .
   ```

3. Open your browser and navigate to `http://localhost:8080`.

## Pushing Local Updates

To push any future local updates to GitHub, run the helper script:
```bash
./push.sh
```
