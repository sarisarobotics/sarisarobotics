export interface HardwareSpecEntry {
  id: string;
  category: 'IMU' | 'LiDAR & Depth' | 'Compute & Flight Controller';
  name: string;
  vendor: string;
  interfaceBus: string;
  keyMetric: string;
  shockOrEnv: string;
  rosDriverStatus: 'Official ROS 2' | 'Community ROS 2' | 'Hardware / MAVLink' | 'NVIDIA JetPack';
  priceTier: string;
  bestFor: string;
  notes: string;
}

export const HARDWARE_SPEC_MATRIX: HardwareSpecEntry[] = [
  {
    id: 'imu-bmi088',
    category: 'IMU',
    name: 'Bosch BMI088 (6-DOF MEMS)',
    vendor: 'Bosch Sensortec',
    interfaceBus: 'SPI (up to 10 MHz) / I2C',
    keyMetric: 'Bias instability ~2–4 deg/hr (consumer vibration-damped accel)',
    shockOrEnv: 'Up to 10,000 g shock · Industrial vibration immunity',
    rosDriverStatus: 'Hardware / MAVLink',
    priceTier: '$ (~$5 IC / ~$35 breakout)',
    bestFor: 'PX4 / ArduPilot UAVs, rugged outdoor rovers',
    notes: 'De facto Pixhawk 6X primary IMU due to low alias accelerometer sensitivity under brushless rotor vibration.'
  },
  {
    id: 'imu-icm42688p',
    category: 'IMU',
    name: 'TDK InvenSense ICM-42688-P',
    vendor: 'TDK InvenSense',
    interfaceBus: 'SPI (24 MHz) / I2C / I3C',
    keyMetric: 'Gyro noise 0.0028 dps/rtHz · Temp-calibrated',
    shockOrEnv: 'Up to 20,000 g shock · External CLKIN hardware sync',
    rosDriverStatus: 'Hardware / MAVLink',
    priceTier: '$ (~$4 IC / ~$28 breakout)',
    bestFor: 'Tightly coupled VIO (OpenVINS / VINS-Fusion) & Oak-D / camera rigs',
    notes: 'Supports FSYNC hardware clock input to stamp camera frames and gyro samples without USB jitter.'
  },
  {
    id: 'imu-vn100',
    category: 'IMU',
    name: 'VectorNav VN-100 Rugged / SMD',
    vendor: 'VectorNav',
    interfaceBus: 'RS-232 / TTL UART / SPI',
    keyMetric: 'In-run bias < 5 deg/hr · Factory kalman AHRS onboard',
    shockOrEnv: '-40°C to +85°C calibration · IP68 rugged housing option',
    rosDriverStatus: 'Community ROS 2',
    priceTier: '$$$ ($700–$1,200)',
    bestFor: 'High-dynamic UAVs, AUVs, commercial AMRs without magnetic distortion',
    notes: 'Eliminates manual magnetometer thermal calibration on carbon-fiber airframes.'
  },
  {
    id: 'imu-xsens-mti630',
    category: 'IMU',
    name: 'Movella Xsens MTi-630',
    vendor: 'Movella (Xsens)',
    interfaceBus: 'CAN bus / RS-232 / UART',
    keyMetric: 'Gyro bias stability 8 deg/hr · 0.2° roll/pitch RMS',
    shockOrEnv: '2,000 g shock · Native industrial CANopen / ISO 11898',
    rosDriverStatus: 'Official ROS 2',
    priceTier: '$$$ ($650–$950)',
    bestFor: 'Mobile factory AMRs and outdoor off-road UGV odometry fusion',
    notes: 'Clean CAN interface prevents USB serial dropout issues across industrial slip-rings.'
  },
  {
    id: 'lidar-livox-mid360',
    category: 'LiDAR & Depth',
    name: 'Livox Mid-360 (Solid-State)',
    vendor: 'Livox',
    interfaceBus: '100 Mbps Ethernet (UDP) · PTP / PPS sync',
    keyMetric: '360° x 59° FOV · 200k pts/s · Non-repetitive scan',
    shockOrEnv: 'IP67 · 6.5 W avg · -20°C to 55°C',
    rosDriverStatus: 'Official ROS 2',
    priceTier: '$$ (~$750)',
    bestFor: 'FAST-LIO2, legged/UAV 3D SLAM, GPS-denied caves & tunnels',
    notes: 'Requires FastDDS/CycloneDDS UDP receive buffer sysctl tuning on host Ethernet for zero packet drops.'
  },
  {
    id: 'lidar-ouster-os1-32',
    category: 'LiDAR & Depth',
    name: 'Ouster OS1-32 (Rev7)',
    vendor: 'Ouster',
    interfaceBus: '1 Gbps Ethernet · IEEE 1588 PTPv2',
    keyMetric: '32–128 beams · 120 m @ 10% reflectivity · 2.6M pts/s',
    shockOrEnv: 'IP68 / IP69K · Co-registered ambient + signal channels',
    rosDriverStatus: 'Official ROS 2',
    priceTier: '$$$$ ($3,500–$8,000)',
    bestFor: 'Outdoor heavy AMRs, off-highway vehicles, benchmark SLAM datasets',
    notes: 'Outputs organized 2D-image-like structured clouds ideal for both geometric SLAM and CNNs.'
  },
  {
    id: 'cam-realsense-d455',
    category: 'LiDAR & Depth',
    name: 'Intel RealSense D455',
    vendor: 'Intel RealSense',
    interfaceBus: 'USB 3.2 Gen 1 Type-C · Hardware Sync pins',
    keyMetric: '0.6–6 m active stereo + global shutter RGB + BMI055 IMU',
    shockOrEnv: 'Indoor/shaded outdoor IR projector · 95 mm baseline',
    rosDriverStatus: 'Official ROS 2',
    priceTier: '$ (~$420)',
    bestFor: 'Indoor warehouse obstacle voxel clearing & bench manipulation',
    notes: 'USB-C cable locking screws are mandatory on mobile robots to prevent random bus resets from vibration.'
  },
  {
    id: 'compute-jetson-orin-nano',
    category: 'Compute & Flight Controller',
    name: 'NVIDIA Jetson Orin Nano Super (8 GB)',
    vendor: 'NVIDIA',
    interfaceBus: 'PCIe M.2 NVMe · CSI-2 (4-lane) · CAN · GbE',
    keyMetric: 'Up to 67 INT8 Sparse TOPS · 7W–25W TDP envelope',
    shockOrEnv: 'JetPack 6 (Ubuntu 22.04) · JetPack 7 (Ubuntu 24.04)',
    rosDriverStatus: 'NVIDIA JetPack',
    priceTier: '$ ($249 dev kit)',
    bestFor: 'Onboard Isaac ROS VSLAM, companion UAV VIO, LeRobot edge inference',
    notes: 'Gotcha: Never upgrade Ubuntu base beyond the matching JetPack L4T kernel; always containerize ROS 2 Jazzy/Lyrical over JetPack 6 if kernel-pinned.'
  },
  {
    id: 'compute-pixhawk-6x',
    category: 'Compute & Flight Controller',
    name: 'Pixhawk 6X (FMUv6X)',
    vendor: 'Holybro / Dronecode',
    interfaceBus: '100M Ethernet + Dual CAN-FD + Dual UART + PWM/DShot',
    keyMetric: 'STM32H753 (480 MHz) + Triple-redundant vibration-isolated IMUs',
    shockOrEnv: 'Separated IMU heater & Domed foam isolation · Open FMUv6X standard',
    rosDriverStatus: 'Hardware / MAVLink',
    priceTier: '$$ (~$340)',
    bestFor: 'Commercial PX4 & ArduPilot multirotors/VTOLs running uXRCE-DDS',
    notes: 'Use dedicated 100M Ethernet DDS link instead of crowded telemetry radios when streaming VIO odometry into PX4 EKF2.'
  }
];
