# GateLabs

An interactive digital logic learning app. Flip inputs, watch signals propagate, and see how each circuit behaves, all in the browser, no installation required.

[Live demo](https://gatelabs.vercel.app)

## What You Can Explore

GateLabs is organized into four circuit areas.

### Logic Gates

The seven primitive gates, each with an interactive block diagram, truth table, Boolean expression, and logic symbol:

- AND, OR, NOT
- NAND, NOR
- XOR, XNOR

### Combinational Circuits

Circuits whose output depends only on the current inputs:

- **Adders**: Half Adder, Full Adder
- **Subtractors**: Half Subtractor, Full Subtractor
- **Multiplexer**: 2-to-1 MUX
- **Demultiplexer**: 1-to-2 DEMUX
- **Decoder**: 2-to-4 Decoder
- **Encoder**: 4-to-2 Encoder

### Sequential Circuits

Circuits that remember state across clock cycles:

- **SR Latch**: set/reset memory element
- **D Flip-Flop**: captures input on the clock edge
- **JK Flip-Flop**: set, reset, hold, and toggle
- **T Flip-Flop**: toggles on each clock pulse

### TTL ICs

Real 74-series chips with interactive DIP pinouts and datasheet links:

- 7400 (Quad NAND), 7402 (Quad NOR), 7404 (Hex Inverter)
- 7408 (Quad AND), 7432 (Quad OR), 7486 (Quad XOR), 74266 (Quad XNOR)

## How It Works

Every circuit follows the same learning flow:

1. **Toggle inputs** to change the logic state.
2. **Watch outputs** update live in the block diagram.
3. **Read the truth table** (or state table for sequential circuits); the active row is highlighted.
4. **Study the expression and diagram** to connect the behavior to the Boolean logic behind it.

Sequential circuits advance on the clock's rising edge and include a reset to clear stored state.


## Contributing

See [CONTRIBUTION.md](CONTRIBUTION.md) for setup, project structure, and contribution guidelines.

## License

MIT. See [LICENSE](LICENSE).
