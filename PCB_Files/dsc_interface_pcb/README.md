# DSC interface, MOSFET version (V2.3)

Interface board between a DSC PowerSeries Keybus and an ESP32-C3 Super Mini.

**V2.3 has not been built or tested yet.** Only the design files have been checked. We recommend that you wait with ordering this board until it has been tested. If you build one anyway, check it carefully before you connect it to your panel.

![Board](pcb.png)

## Power

The board can power the ESP32 from the panel (12V to 5V) or from USB.

| Power from | JP1 shunt |
|---|---|
| Panel | Fitted |
| USB | **Removed** |

**Remove the JP1 shunt before plugging in a USB cable.** The 5V pin of the ESP32-C3 Super Mini is usually wired straight to USB 5V. D1 stops USB from feeding the converter (U2), but it does not stop the panel supply from reaching the USB port.

JP1 pin 1, marked **5V** on the board, is the 5V from the converter (about 4.7V after D1). It can be used as a 5V source for something else, with or without the shunt fitted. Pin 2, marked **ESP**, goes to the 5V pin of the ESP32. The supply can give up to 0.5A in total, including the ESP32, so keep the extra load small.

The panel and USB grounds are connected together. This board is not isolated.

Before fitting the ESP32 for the first time, fit the JP1 shunt, connect 12V and check for about 4.7V to 5V on its 5V pad.

## Connections

J1, from pin 1: yellow (clock), green (data), red (12V), black (GND).

J2 is optional. It gives access to 3V3, clock, data and GND for use with another ESP board.

## ESPHome configuration

```yaml
  # ESP32-C3 Super Mini
  dscclockpin: "5"
  dscreadpin: "6"
  dscwritepin: "6"
```

The read and write pins are the same, as the green line is bidirectional. The pins for other ESP boards are in the schematic.

## Schematic

[![Schematic](schematic.png)](schematic.pdf)

**Note:** Q1 and Q2 convert between the 12V of the Keybus and the 3.3V of the ESP32. The yellow line (clock) is only read. The green line (data) works in both directions through Q2, so it needs only one ESP32 pin for reading and writing.

The power supply at the bottom makes 5V for the ESP32 from the red wire. JP1 connects it to the ESP32, see [Power](#power). J2 is crossed out because it is optional and not fitted.

## Parts

| Ref | Part |
|---|---|
| U1 | ESP32-C3 Super Mini |
| Q1, Q2 | 2N7000 |
| R1, R2 | 10k |
| J1 | 4 position 5mm screw terminal |
| J2 | 4 pin 2.54mm header (optional) |
| F1 | Bel 0ZRE0025FF, 250mA hold resettable fuse |
| D1 | 1N5817 |
| D2 | P6KE18A (unidirectional, not P6KE18CA). Recommended. Protects against surges, and protects the supply if red and black are swapped, by tripping F1 |
| C1 | 10uF 35V electrolytic, 5mm diameter, 2mm lead spacing |
| C2 | 22uF 16V electrolytic, 5mm diameter, 2mm lead spacing |
| U2 | Recom R-78E5.0-0.5 |
| JP1 | 2 pin 2.54mm header with a shunt |

U2 alternatives:
- Recom R-78E5.0-1.0. It has the same pins and size. Keep F1 at 250mA, as the board does not need the extra current.
- Mornsun K7805-500R3, the through-hole version and not the SMD K7805JT. It needs C1 and C2 fitted, both low ESR, with C1 rated 50V.

Notes:
- R1 and R2 can be omitted, as the ESP32 GPIO pins are set to input_pullup.
- Q1 and Q2 can be other low power N-channel MOSFETs. Check the pin order, as some are reversed, such as the BS170. The TN2106N3-G fits directly and turns on at a lower voltage (2V max), which suits 3.3V better than the 2N7000 (3V max).
- Yellow and green need no pull-ups on this board, as the panel already has them.

## Files

- `dsc_interface_pcb.kicad_pro`, `.kicad_sch`, `.kicad_pcb`: KiCad 10 project
- `schematic.pdf`, `schematic.png`: schematic
- `gerbers.zip`: gerber and drill files to send to a PCB manufacturer

## Changes in V2.3

- Added a ground plane on both sides, except around the WiFi antenna

## Changes in V2.2

- Added a 12V to 5V supply, so the ESP32 can be powered from the panel
- Marked the 5V and ESP pins of JP1
- Removed the 12V output terminal (J3)
- Moved the ESP32 and re-routed the board for more clearance around the WiFi antenna
