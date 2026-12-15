# Virtual Factory · Andon & OEE Demo

Standalone browser simulation for three fictitious packaging lines: bottle, can and keg. It uses synthetic data only and makes no network requests. It does not connect to a real MES, PLC or factory database.

## Run

Open `index.html` in a modern desktop or mobile browser. No installation is required.

- **Beslemeyi durdur / Dolu almayı durdur**: inject an upstream or downstream stop on one line.
- **Devam et**: resume production and record the completed stop.
- **Duraklat / +1 dk / Sıfırla**: pause, step one simulated minute, or reset.
- One real second corresponds to one simulated production minute while running.

### OEE

**OEE = Availability × Performance × Quality**. Planned time is the elapsed simulation time. Availability uses running minutes, performance compares total output against ideal output during those running minutes, and quality uses good units divided by total units. Idle time before the first tick is displayed as not yet measured. These are simplified portfolio-demo metrics, not production commissioning criteria.

## Tests

With Node.js installed: `node --test sim.test.cjs`.

