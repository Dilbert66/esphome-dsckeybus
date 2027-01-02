# DSCKeyBus ESPHOME custom component to interface to a DSC POWERSERIES alarm system.

If you like this project and wish to supplement my coffee intake, please click the button below to donate! Thank you!

[!["Buy Me A Coffee"](https://www.buymeacoffee.com/assets/img/custom_images/orange_img.png)](https://www.buymeacoffee.com/Dilbert66)

This is an implementation of an ESPHOME custom component to interface directly to a [DSC POWERSERIES](https://www.dsc.com/dsc-security-products/g/PowerSeries/4)  alarm system using the keybus interface and  very inexpensive ESP32 or ESP8266 modules.

For the older DSC Classic panels (PC1500, PC1550, PC2550 and PC3000), use [esphome-dscClassic](https://github.com/Dilbert66/esphome-dscClassic) instead. It is experimental, because it hasn't been tested with a real panel yet.

**NOTE:** An ESP32 is recommended. The ESP8266 will also work, but it has much less memory, which limits what else you can run on it, and it supports up to 4 partitions instead of 8.

Using a heavily modified DSC keybus interface library from https://github.com/taligentx/dscKeybusInterface, it provides full read and write control of the alarm system. The idea and yaml code is based on the DIY example at: https://github.com/Margriko/Paradox-ESPHome.

## New board design

There is a new board for this project: the **[DSC interface V2.3](PCB_Files/dsc_interface_pcb/README.md)**. It connects an ESP32-C3 Super Mini to the Keybus, and can power it from the 12V of the panel, so you don't need a separate power supply. All parts are through-hole.

The [README of the board](PCB_Files/dsc_interface_pcb/README.md) has the schematic, the parts list and the gerber files. The other boards are listed in [Ready-made boards](#ready-made-boards).

**It has not been built or tested yet**, so we recommend that you wait with ordering it.

## Optional add-ons

These work with this project and are in my [esphome-components](https://github.com/Dilbert66/esphome-components) repository:

- **[Web keypad](https://github.com/Dilbert66/esphome-components#web-keypad)**: a web page with a virtual keypad and all your sensors, served by the device itself. It works with or without Home Assistant.
- **[Telegram bot](https://github.com/Dilbert66/esphome-components#telegram-bot)**: control the alarm and get its messages from your phone, without any other server. It doesn't run on the ESP8266.

**Upgrading?** Read the [upgrade notes](https://github.com/Dilbert66/esphome-components#upgrading-from-an-earlier-version) first, because some recent changes can affect a configuration that already works.

## Installation

This library is designed around the "external components" feature of ESPHome (https://esphome.io/components/external_components.html).  The previous version of this library was using the older "custom components" feature which is being deprecated.  Using external components is a much better alternative and allows for much easier install and customization.

To install, first copy the DscAlarm.yaml file from here to your esphome directory. You can then edit it either directly or using the ESPHome dashboard to match your alarm panel setup.  The yaml is self explanatory.  Secondly, for the main library support code installation you have two choices:

 1: You can leave the yaml external_components source line uncommented and it will automatically fetch the required code from my esphome-components repository during the compile.  
 
 or alternatively:
 
 2: If you prefer a more manual approach, you can comment out the github source line and uncomment the source "my_components" line.  You will then need to create a matching my_components directory in your esphome home path.  Name it anything you like as long as it matches the source line in the yaml.  You then copy all content from the "components" directory located in repository https://github.com/Dilbert66/esphome-components/tree/main/ to this new directory. Please note that for any future updates, you will again need to do the copy process.

The following services are published to home assistant for use in various scripts.  Please note that you will also need to have a transistor on the green data line to give you write access to the bus as shown in the wiring diagram.

	alarm_disarm: Disarms the alarm with the user code provided, or the code specified in the configuration.
	alarm_arm_home: Arms the alarm in home mode.
	alarm_arm_away: Arms the alarm in away mode.
	alarm_arm_night: Arms the alarm in night mode (no entry delay).
	alarm_trigger_panic: Trigger a panic alarm.
        alarm_trigger_fire: Trigger a fire alarm.
	alarm_keypress_partition: Sends a string of characters to the alarm system to the selected partition
        set_zone_fault: Triggers an open/close on one of the zone emulator virtual zones
	set_panel_time: Set the time on your panel. For the esp32 on. Automatically syncs the time with an ntp server.
	set_panel_time_manual: Set the time on your panel directly.
    
    
These are similar services to those provided by the Envisalink Home Assistant integration (which requires a more expensive Envisalink interface board to be installed in your alarm system panel). See: https://www.home-assistant.io/integrations/envisalink/

A new feature of the firmware is the ability to emulate multiple PC5108 zone adapters to give you up to 64 zones if your system supports it. Example configuration to add emulation of zones 17-24 in the dscalarm.yaml file.  

Example config: 
```
  #zone expander addresses:
  # 9  - zones 9-16
  # 10 - zones 17-24
  # 11 - zones 25-32
  # 12 - zones 33-40 (for systems with 64 zone support)
  # 13 - zones 41-48 (for systems with 64 zone support)
  # 14 - zones 49-56 (for systems with 64 zone support)
  # 16 - zones 57-64 (for systems with 64 zone support)  
  expanderAddr1: "10" # 1st zone expander emulator address to use . Set to 0 to disable. 
  expanderAddr2: "0" # 2nd expander emulator address to use . Set to 0 to disable. 
```
A new service is also made available in home assistant called  esphome.\<yourdscsystemname\>_set_zone_fault with attributes zone and fault: 
zone is 2 digit zone number and fault is 0 or 1 where 1 sets a zone as open and 0 closes it. By calling this service from a home assistant function, you can enable any event, sensor, etc to trigger any one of your emulated zones in your alarm system.

Relay module support is also added.   This will give your panel the ability to trigger an event on any PGM channel output.  See the yaml file for an example configuration.  An example output for pgm 1 will show in home assistant as <systemname> PGM 1. You can add more fields in the yaml config file.

This version now also adds the ability to display the low battery warning status of any wireless zones.  These will be shown in the "zone status" field of the yaml.   Also in that field, you will see the alarm status, open and bypass statuses of any zones.
The display format for a low battery is BL:zz and alarm status will be shown as AL:zz  where zz is the zone number.  Bypass is BY:xx and open is OP:xx.

I've also added a custom alarm panel card with new  functions from the library that provides similar functions as available from an LCD keypad.  This includes the display menus and the ability to fully program your system using full text display of all fields.
	
## Example in Home Assistant
![Image of HASS example](https://github.com/Dilbert66/esphome-dsckeybus/blob/master/dsckeybusinterface.png)

The returned statuses for Home Assistant are: armed_away, armed_home, armed_night, pending, disarmed, triggered and unavailable.  

	
Sample Home Assistant Template Alarm Control Panel configuration with simple services (defaults to partition 1).

```
alarm_control_panel:
  - platform: template
    panels:
      safe_alarm_panel:
        name: "Alarm Panel"
        value_template: "{{states('sensor.dscalarm_status_partition_1')}}"
        code_arm_required: false
        
        arm_away:
			action: esphome.dscalarm_alarm_arm_away
                  
        arm_home:
           action: esphome.dscalarm_alarm_arm_home
          
        arm_night:
           action: esphome.dscalarm_alarm_arm_night
            data_template:
              code: '{{code}}' #if you didn't set it in the yaml, then send the code here
          
        disarm:
           action: esphome.dscalarm_alarm_disarm
            data_template:
              code: '{{code}}'                    

```

Alternative Home assistant configuration using specified partition with set_alarm_state service.

```
alarm_control_panel:
  - platform: template
    panels:
      safe_alarm_panel:
        name: "Alarm Panel - Partition 2"
        value_template: "{{states('sensor.dscalarm_status_partition_1')}}"
        code_arm_required: false
        
        arm_away:
           action: esphome.dscalarm_set_alarm_state
            data_template:
			  partition: 2
			  state: "A"
			  code: ""
      
        arm_home:
           action: esphome.dscalarm_set_alarm_state
            data_template:
              partition: 2
			  state: "S"
			  code: ""

        arm_night:
           action: esphome.dscalarm_set_alarm_state
            data_template:
              partition: 2
              state: "N"
              code: '{{code}}'  
          
        disarm:
           action: esphome.dscalarm_set_alarm_state
            data_template:
              partition: 2
              state: "D"
              code: '{{code}}'            
```
## Services

- Basic alarm services. These services default to partition 1:

	- "alarm_disarm", Parameter: "code" (access code)
	- "alarm_arm_home" 
	- "alarm_arm_night", Parameter: "code" (access code)
	- "alarm_arm_away"
	- "alarm_trigger_panic"
	- "alarm_trigger_fire"
    - "set_zone_fault", Parameters: "zone" , "fault" eg zone: 17, fault: 1 (or true) 


- Intermediate command service. Use this service if you need more versatility such as setting alarm states on any partition:

	- "set_alarm_state",  Parameters: "partition","state","code"  where partition is the partition number from 1 to 8, state is one of "D" (disarm), "A" (arm_away), "S" (arm_home), "N" (arm_night), "P" (panic) or "F" (fire) and "code" is your panel access code (can be empty for arming, panic and fire cmds )

- Generic command service. Use this service for more complex control:

	- "alarm_keypress",  Parameter: "keys" where keys can be any sequence of cmds from the list below. For example to arm partition 2  in night mode you set keys to be "/2Nxxxx" where xxxx is your access code. Alternatively you can use the * code for the same function and send /2*9xxxx.   


```
	  case '/': setPartition = true; validKey = false; break;
      case '0':
      case '1': writeKey = 0x05; break;
      case '2': writeKey = 0x0A; break;
      case '3': writeKey = 0x0F; break;
      case '4': writeKey = 0x11; break;
      case '5': writeKey = 0x16; break;
      case '6': writeKey = 0x1B; break;
      case '7': writeKey = 0x1C; break;
      case '8': writeKey = 0x22; break;
      case '9': writeKey = 0x27; break;
      case '*': writeKey = 0x28; writeAsterisk = true; break;
      case '#': writeKey = 0x2D; break;
      case 'F':
      case 'f': writeKey = 0x77; writeAlarm = true; break;                    // Keypad fire alarm
      case 's':
      case 'S': writeKey = 0xAF; writeArm[writePartition - 1] = true; break;  // Arm stay
      case 'w':
      case 'W': writeKey = 0xB1; writeArm[writePartition - 1] = true; break;  // Arm away
      case 'n':
      case 'N': writeKey = 0xB6; writeArm[writePartition - 1] = true; break;  // Arm with no entry delay (night arm)
      case 'A':
      case 'a': writeKey = 0xBB; writeAlarm = true; break;                    // Keypad auxiliary alarm
      case 'c':
      case 'C': writeKey = 0xBB; break;                                       // Door chime
      case 'r':
      case 'R': writeKey = 0xDA; break;                                       // Reset
      case 'P':
      case 'p': writeKey = 0xDD; writeAlarm = true; break;                    // Keypad panic alarm
      case 'x':
      case 'X': writeKey = 0xE1; break;                                       // Exit
      case '[': writeKey = 0xD5; break;                                       // Command output 1
      case ']': writeKey = 0xDA; break;                                       // Command output 2
      case '{': writeKey = 0x70; break;                                       // Command output 3
      case '}': writeKey = 0xEC; break;                                       // Command output 4
```	 

## Custom Alarm Panel Card
I've added a sample lovelace alarm-panel card, customized to work with this ESP library's services.   I've also added two new text fields that will be used by the card to display the panel prompts the same way a real keypad does. To configure the card, just place the `alarm-keypad-card.js` file from the ha_cards folder into the `/config/www` directory of your Home Assistant installation and add a new resource in your lovelace configuration pointing to `/local/alarm-keypad-card.js`. <br>
Add a reference to alarm-keypad-card.js in Lovelace. There are two ways to do that:<br>
1. Using UI:  go to settings (cog icon bottom left in sidebar menu), click on 'dashboards', click on top right 3 dots option then on Resources,
  bottom right 'add resource' option, in window, paste the url as '/local/alarm-keypad-card.js?id=1', select javascript module.

2. Using YAML: Add following code to lovelace section

```yaml
resources:
- url: /local/alarm-keypad-card.js?id=1
  type: module
```
*** NOTE *** :  Every time you update this file, you will need to increase the id=xx number in the url by 1 in order to force the browser to reload it.

### Card options

The card has a visual editor in Home Assistant. These options are not needed, but can be useful:

| Option | Default | Use |
|---|---|---|
| `device` | | Name of the ESPHome device, for example `dscalarm`. The card then finds the action and the sensors itself, so you don't need to set `service`, `disp_line1` and so on. Anything you do set is used instead of what it finds |
| `partition` | `1` | The partition of the keypad. It is used to find the sensors, and for keys without a partition in their own settings |
| `sound` | `true` | Set to `false` to silence the beeps, for example on the dashboard of your phone |
| `sound_volume` | `100` | Volume of the beeps in percent |
| `sound_path` | | Only needed to use your own sounds: the folder with your `1_beep.mp3`, `2_beeps.mp3` and `3_beeps.mp3`, for example `/local`. Without it, the browser makes the beeps |
| `vibration_duration` | `5` | Vibration in milliseconds when a key is pressed. `0` turns it off |
| `scale` | `1` | Size of the card |
| `button_left` | `false` | Set to `true` to put the function buttons A to D on the left of the number keys instead of the right (only for `alarm-keypad-card`) |
| `confirm_A` to `confirm_H` | `false` | Ask for confirmation before a button sends its command (only for `alarm-keypad-card`) |
| `hold_A` to `hold_D` | `true` | The button must be held for 2 seconds to send its command. Set it to `false` for a normal button. It is also off if only `confirm_` is set for the button (only for `alarm-keypad-card`) |
| `hold_E` to `hold_H` | `false` | The same for the bottom row, for example for a panic button (only for `alarm-keypad-card`) |

With `device`, a status icon gets its sensor from its label: `READY`, `ARMED`, `AWAY`, `STAY`, `TROUBLE`, `BYPASS`, `CHIME` or `AC`. If you use another label, set its sensor yourself, for example `sensor_A`. The labels only matter for `alarm-keypad-card`.

A question mark instead of a status icon means that Home Assistant has no data for that sensor, usually because the ESP is offline.

There is also a card that looks like a DSC keypad: `alarm-keypad-card-dsc.js`, with the type `custom:alarm-keypad-card-dsc`. Install it the same way. It only needs the name of the device, and its keys need no configuration. Like on a real keypad, the fire, alert, panic, stay, away, chime, reset and exit keys must be held for 2 seconds. A shorter press does nothing. Set `hold_stay`, `hold_away`, `hold_chime`, `hold_reset` or `hold_exit` to `false` to make one a normal key. The fire, alert and panic keys must always be held.

### Panel Card example
	
![image](https://github.com/user-attachments/assets/c4036487-55e4-4710-a05e-575c4709c5d6)



### Panel card example lovelace configuration

```
type: custom:alarm-keypad-card
title: DSC Keypad
#instead of the display lines, beep, service and sensors below, you can give only the device and the partition:
#device: dscalarm
#partition: 1
disp_line1: sensor.dscalarm_ln1_1
disp_line2: sensor.dscalarm_ln2_1
service_type: esphome
service: dscalarm_alarm_keypress_partition
status_A: READY
status_B: ARMED
status_C: TROUBLE
status_D: AC
sensor_A: binary_sensor.dscalarm_rdy_1
sensor_B: binary_sensor.dscalarm_arm_1
sensor_C: binary_sensor.dscalarm_tr
sensor_D: binary_sensor.dscalarm_ac
status_A_off_icon: mdi:circle-off-outline
status_A_on_icon: mdi:check-circle
status_A_color: green
status_B_on_icon: mdi:shield-lock
status_B_off_icon: mdi:shield-off-outline
status_B_color: red
status_C_on_icon: mdi:alert
status_C_off_icon: mdi:triangle-outline
status_C_color: orange
status_D_on_icon: mdi:power-plug
status_D_off_icon: mdi:power-plug-off-outline
status_D_color: green

#all style/color settings are optional. These are the default for dark and light modes
style:
  "--lcdbgcolordark": "#859c99"
  "--lcdtextcolordark": "#222"
  "--buttonbgcolordark": var(--input-fill-color)
  "--buttontextcolordark": var(--primary-color)
  "--buttonhovercolordark": var(--outline-hover-color)
  "--buttonactivecolordark": var(--secondary-text-color)
  "--buttonfocuscolordark": var(--outline-color)
  "--sensoroffcolordark": "#8a8a8a"
  "--bordercolordark": var(--disabled-color)

  "--sensoroffcolorlight": "#767676"
  "--lcdbgcolorlight": "#859c99"
  "--lcdtextcolorlight": "#222"
  "--buttonbgcolorlight": var(--input-fill-color)
  "--buttontextcolorlight": var(--primary-color)
  "--buttonhovercolorlight": var(--outline-hover-color)
  "--buttonactivecolorlight": var(--secondary-text-color)
  "--buttonfocuscolorlight": var(--outline-color)
  "--bordercolorlight": var(--disabled-color)

button_A: STAY
button_B: AWAY
button_C: NIGHT
button_D: CHIME
button_E: ""
button_F: <
button_G: ">"
button_H: ""
cmd_A:
  keys: S
  partition: 1
cmd_B:
  keys: W
  partition: 1
cmd_C:
  keys: "N"
  partition: 1
cmd_D:
  keys: C
  partition: 1
cmd_F:
  keys: <
  partition: 1
cmd_G:
  keys: ">"
  partition: 1
key_0:
  keys: "0"
  partition: 1
key_1:
  keys: "1"
  partition: 1
key_2:
  keys: "2"
  partition: 1
key_3:
  keys: "3"
  partition: 1
key_4:
  keys: "4"
  partition: 1
key_5:
  keys: "5"
  partition: 1
key_6:
  keys: "6"
  partition: 1
key_7:
  keys: "7"
  partition: 1
key_8:
  keys: "8"
  partition: 1
key_9:
  keys: "9"
  partition: 1
key_star:
  keys: "*"
  partition: 1
key_pound:
  keys: "#"
  partition: 1
text_1: BYPASS
text_2: SERV
text_3: ALARMS
text_4: CHIME
text_5: CODES
text_6: FUNC
text_7: OUTP
text_8: PROG
text_9: NIGHT
text_star: SELECT
text_pound: ENTER
text_0: ""
beep: sensor.dscalarm_bp_1
button_disabled_A: false
button_disabled_B: false
button_disabled_C: false
button_disabled_D: false
button_disabled_E: true
button_disabled_F: false
button_disabled_G: false
button_disabled_H: true
#buttons A to D must be held for 2 seconds, unless you set this to false. For E to H it is off by default
hold_A: true
hold_B: true
hold_C: true
hold_D: true
#hold_H: true
#ask for confirmation with a pop-up instead (confirm_A to confirm_H). If a button has both, only the hold is used
#confirm_H: true
scale: 1
button_left: false
view_bottom: true
```

## GPIO sensors on the ESP32

If you connect your own sensors to the same ESP32 as the panel, add `use_interrupt: false` to each `gpio` binary sensor:

```yaml
binary_sensor:
  - platform: gpio
    name: "Window"
    pin: GPIO05
    use_interrupt: false
```

The DSC component keeps reading the panel while the ESP32 writes to its flash, for example when it saves a setting. A `gpio` sensor that uses an interrupt prevents this. Everything still works, but a panel message can then be missed or garbled during a write. With `use_interrupt: false`, ESPHome checks the pin regularly instead, which is fast enough for doors, windows and motion sensors.

The ESP8266 and RP2040 don't need this.

## MQTT Support
If you would like to use MQTT communications with Homeassistant or alternatively use ESPHOME with other platforms that can support MQTT, you can modify the configuration to use the MQTT protocol instead of the native HA API integration.  This simply involves the addition of an mqtt: configuration section in the yaml and to remove the api: section.   Please see the ESPHOME MQTT documentation for more details: https://esphome.io/components/mqtt.html .  For an example on how to configure the alarm-panel-card to use MQTT services, please see the lovelace.yaml file.  

Command topic is "&lt;yoursystemnameinesphome&gt;/alarm/set"
	
Command payload for sending key commands: {"keys":"&lt;sequenceofkeys&gt;","partition":&lt;partition#&gt;}
	
Command payload to set an expander fault status: {"zone":&lt;zone#&gt;,"fault":&lt;on:off or 0:1&gt;}
	
Command payload to set an alarm state: {"state":"&lt;alarmstate&gt;","partition":&lt;partition#&gt;,"code":"&lt;accesscode&gt;"} - see set_alarm_state api command above for more details

Sensor data will follow the HA MQTT discovery format. See here for details: https://www.home-assistant.io/docs/mqtt/discovery/

The old Arduino MQTT example is retired: it was out of date, and ESPHome does the same with the settings above. You can still find the [last version](https://github.com/Dilbert66/esphome-dsckeybus/tree/1d5f9fa4414892d4aded9702d9f28310f0ee8e4b/Mqtt_Example) in the history, but it is no longer supported.
	
## Wiring
### Mosfet level converter version - recommended
![image](https://github.com/Dilbert66/esphome-dsckeybus/assets/7193213/46abd72b-fec5-4fc3-af86-cf55fbc81a26)



Notes: You need to set dscreadpin = dscwritepin in the yaml config.  eg: dscwritepin: 21, dscreadpin: 21, dscclockpin: 22
This version uses a bidirectional read/write configuration for the green line. The yellow line is read only.
Thanks to utmba95 for the design suggestion and testing.

### Resistor divider version	
![image](https://github.com/Dilbert66/esphome-dsckeybus/assets/7193213/a91c331e-be00-4852-9092-06d7c95168db)


Notes: Write access to the Keybus requires an NPN transistor and a resistor.  Most small signal NPN transistors should be suitable.

### Ready-made boards

You can send the gerber files of these boards to a PCB manufacturer:

| Board | For |
|---|---|
| [DSC interface V2.3](PCB_Files/dsc_interface_pcb/README.md), mosfet version | ESP32-C3 Super Mini |
| [Older boards](PCB_Files) | NodeMCU, Wemos D1 Mini, Wemos D1 R2, WT32-ETH01 |

**V2.3 has not been built or tested yet.** We recommend that you wait with ordering it until it has been tested. If you build one anyway, **remove the JP1 shunt before you plug in a USB cable**, and read the [README of the board](PCB_Files/dsc_interface_pcb/README.md) first. It has the connections, the settings and the parts list.

## Optocoupler ground isolated version
![image](https://user-images.githubusercontent.com/7193213/193299293-5ac6c36c-e589-4857-8854-33118530fee5.png)

* esp32: connect the DSC lines to GPIO pins that are normally low to avoid putting spurious data on the Keybus: GPIO22, GPIO21 and GPIO18.

* When powering the ESP from an external power supply such as USB (recommended) ensure you still connect the ground to the DSC panel if you are not using the isolated circuit version.
	

## Useful tools
jpmeijers has generously provided a python script to allow getting the installer code from a DSC panel.  See the README and associated files in the extras\crack_installer_code folder

## References
* ESPHOME yaml and component structure based on code from https://github.com/Margriko/Paradox-ESPHome
* Wiring and DSC library from https://github.com/taligentx/dscKeybusInterface
* ESPHOME diy examples from https://esphome.io/guides/diy.html
* Thanks to jpmeijers for the unlock script
* Also many thanks to the various people who have helped updating this library by testing and posting logs.

