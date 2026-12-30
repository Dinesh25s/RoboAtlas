# RoboAtlas

All robotics in one place.

RoboAtlas is a maintained robotics list: stacks, books, courses, tools, and recent papers. It is kept as a separate repository.

## Contents

- [Ground](#ground)
- [Air](#air)
- [Water](#water)
- [Space](#space)
- [Humanoids](#humanoids)
- [Core stack](#core-stack)
- [Books and courses](#books-and-courses)
- [Library](#library)
- [Landmark papers](#landmark-papers)
- [Recent papers](#recent-papers)
- [Contributors](#contributors)
- [Contribute](#contribute)
- [Maintain](#maintain)
- [Support](#support)
- [License](#license)

## Ground

Wheeled mobile robots, warehouse AMRs, off-road UGVs, and autonomous vehicles.

- [Nav2 (ROS 2 Navigation Framework)](https://github.com/ros-navigation/navigation2) - Production-grade ROS 2 autonomous mobile robot navigation stack featuring BehaviorTree orchestration, layered costmaps, and modern planners. Apache-2.0 / BSD-3-Clause / LGPL-2.1-or-later. active.
- [SLAM Toolbox](https://github.com/SteveMacenski/slam_toolbox) - Default ROS 2 2D LiDAR SLAM package supporting synchronous/asynchronous mapping, serialized pose-graph persistence, and lifelong localization. LGPL-2.1. active.
- [TurtleBot 4](https://github.com/turtlebot/turtlebot4) - Official ROS 2 mobile robotics reference platform combining iRobot Create 3 base, Raspberry Pi 4, 2D LiDAR, and OAK-D stereo vision. Apache-2.0. maintained.
- [Autoware](https://github.com/autowarefoundation/autoware) - World's leading open-source ROS 2 software stack for autonomous driving, shuttles, delivery pods, and off-road ground vehicles. Apache-2.0. active.
- [AgOpenGPS](https://github.com/AgOpenGPS-Official/AgOpenGPS) - Open-source Apache-2.0 precision agriculture guidance, RTK autosteer, and field section-control software for autonomous farm machinery. Apache-2.0. active.
- [Linorobot2 (ROS 2 Autonomous Mobile Robot)](https://github.com/linorobot/linorobot2) - Modular open-source ROS 2 framework for building 2WD, 4WD, and Mecanum autonomous mobile robots with Gazebo, SLAM Toolbox, and Nav2. Apache-2.0. active.
- [Spatio-Temporal Voxel Layer (STVL)](https://github.com/SteveMacenski/spatio_temporal_voxel_layer) - 3D OpenVDB voxel costmap plugin for ROS 2 Nav2 tracking overhanging obstacles and time-decaying depth/LiDAR detections. LGPL-2.1. active.
- [robot_localization (EKF & UKF Sensor Fusion)](https://github.com/cra-ros-pkg/robot_localization) - Canonical ROS 2 Extended Kalman Filter (EKF) and Unscented Kalman Filter (UKF) state estimation suite for mobile robots. BSD-3-Clause. active.
- [comma.ai openpilot (Autonomous Driving OS)](https://github.com/commaai/openpilot) - Production-deployed open robotics driving system delivering end-to-end neural path planning, lane-centering, and ACC across 300+ vehicle models. MIT. active.
- [CARLA](https://github.com/carla-simulator/carla) - Open-source simulator for autonomous driving research. MIT. active.
- [F1TENTH Gym](https://github.com/f1tenth/f1tenth_gym) - This is the repository of the F1TENTH Gym environment. MIT. active.
- [TurtleBot3](https://github.com/ROBOTIS-GIT/turtlebot3) - ROS packages for Turtlebot3 Apache-2.0. active.
- [MRPT](https://github.com/MRPT/mrpt) - :zap: The Mobile Robot Programming Toolkit (MRPT) BSD-3-Clause. active.
- [Apollo](https://github.com/ApolloAuto/apollo) - An open autonomous driving platform Apache-2.0. active.
- [Compass](https://github.com/OpenDriveLab/Compass) - [Navigation Series of Work] Open-world Vision Language Navigation, one of its kind, from Monocular Camera only. license not verified. active.

## Air

Multirotors, fixed-wing aircraft, autonomous VTOLs, and GPS-denied swarms.

- [PX4 Autopilot](https://github.com/PX4/PX4-Autopilot) - Open-source flight control software for multirotors, fixed-wing aircraft, VTOLs, and autonomous unmanned systems. BSD-3-Clause. active.
- [ArduPilot](https://github.com/ArduPilot/ardupilot) - Versatile GPL-3.0 autopilot suite powering ArduCopter, ArduPlane, ArduRover, and ArduSub across drones, rovers, and ROVs. GPL-3.0. active.
- [MAVSDK](https://github.com/mavlink/MAVSDK) - Cross-language SDK (C++, Python, Swift, Rust/gRPC) for controlling MAVLink-compatible drones, missions, telemetry, and offboard flight. BSD-3-Clause. active.
- [MAVROS](https://github.com/mavlink/mavros) - Official MAVLink-to-ROS 1/ROS 2 gateway bridging flight controllers (PX4/ArduPilot) with ROS topics, services, and tf2. BSD-3-Clause. active.
- [VINS-Fusion](https://github.com/HKUST-Aerial-Robotics/VINS-Fusion) - Optimization-based multi-sensor state estimator fusing stereo/mono cameras, IMU, and optional GNSS into globally consistent UAV trajectories. GPL-3.0. quiet.
- [EGO-Planner-v2 (Swarm Playground)](https://github.com/ZJU-FAST-Lab/EGO-Planner-v2) - MINCO-based decentralized swarm trajectory planner for autonomous micro flying robots navigating cluttered unknown forests. GPL-3.0. quiet.
- [Pixhawk Hardware Reference Designs](https://github.com/pixhawk/Hardware) - Official Pixhawk flight controller electrical schematics, FMUv5/v6 standards, and connector pinout reference repository. CC-BY-SA-3.0. quiet.
- [PX4 Autopilot User & Developer Guide](https://docs.px4.io/) - Official CC-BY-4.0 PX4 hardware setup, PID tuning, EKF2 configuration, ROS 2 uXRCE-DDS, and Gazebo SITL handbook. CC-BY-4.0. no_repo_signal.
- [Fast-Planner (Aerial Kinodynamic Trajectory Planner)](https://github.com/HKUST-Aerial-Robotics/Fast-Planner) - HKUST Aerial Robotics Group real-time kinodynamic A* and B-spline trajectory optimizer for agile autonomous quadrotor flight in clutter. GPL-3.0. quiet.
- [PX4 ROS 2 Bridge (px4_ros_com)](https://github.com/PX4/px4_ros_com) - Official PX4 uXRCE-DDS C++ and Python ROS 2 interface exposing VehicleOdometry, TrajectorySetpoint, and OffboardControlMode topics. BSD-3-Clause. maintained.
- [CTU MRS Multi-Rotor UAV Autonomy System](https://github.com/ctu-mrs/mrs_uav_system) - Competition-winning academic aerial robotics stack (MBZIRC / DARPA SubT) providing MPC tracking, SE(3) control, and multi-UAV coordination. BSD-3-Clause. active.
- [QGroundControl](https://github.com/mavlink/qgroundcontrol) - Cross-platform ground control station for drones (Android, iOS, Mac OS, Linux, Windows) Apache-2.0. active.
- [ArduPilot Gazebo](https://github.com/ArduPilot/ardupilot_gazebo) - Plugins and models for vehicle simulation in Gazebo Sim with ArduPilot SITL controllers LGPL-3.0. active.
- [pymavlink](https://github.com/ArduPilot/pymavlink) - python MAVLink interface and utilities license not verified. active.
- [Betaflight](https://github.com/betaflight/betaflight) - Open Source Flight Controller Firmware GPL-3.0. active.
- [Flightmare](https://github.com/uzh-rpg/flightmare) - An Open Flexible Quadrotor Simulator license not verified. quiet.
- [DroneLab](https://github.com/lucialuka/DroneLab) - Open source 3D physics real world simulation and online Reinforcement Learning (RL) platform for training autonomous drone with low latency local AI systems that suit your specific deployment environment. license not verified. active.

## Water

Remotely operated vehicles, untethered AUVs, surface vessels, and marine acoustics.

- [BlueOS](https://github.com/bluerobotics/BlueOS) - Open-source companion operating platform by Blue Robotics for ROVs, USVs, ArduSub telemetry, sonar, and underwater extensions. AGPL-3.0-only. active.
- [Orca4 (BlueROV2 ROS 2 AUV Stack)](https://github.com/clydemcqueen/orca4) - ROS 2 Humble AUV navigation and control stack for BlueROV2 combining ArduSub, MAVROS, 3D Nav2 plugins, and Gazebo Harmonic. MIT. maintained.
- [Project DAVE Underwater Simulator](https://github.com/Field-Robotics-Lab/dave) - Open-source underwater Gazebo simulation environment featuring DVL, multibeam sonar, USBL, and seafloor worlds for maritime vehicles. Apache-2.0. quiet.
- [Blue Robotics Ping-Viewer](https://github.com/bluerobotics/ping-viewer) - Cross-platform open-source GUI and telemetry logger for Blue Robotics Ping1D echosounders and Ping360 scanning sonars. GPL-3.0. maintained.
- [Stonefish](https://github.com/patrykcieslak/stonefish) - Stonefish - an advanced C++ simulation library designed for (but not limited to) marine robotics. GPL-3.0. active.
- [MOOS-IvP](https://github.com/moos-ivp/moos-ivp) - MOOS-IvP is a set of modules for providing autonomy on robotic platforms, in particular autonomous marine vehicles. license not verified. active.
- [VRX (Virtual RobotX)](https://github.com/osrf/vrx) - Virtual RobotX (VRX) resources. Apache-2.0. active.
- [HoloOcean](https://byu-holoocean.github.io/holoocean-docs/) - HoloOcean is a marine robotics simulator from the BYU Field Robotic Systems Lab. The public docs are open; the source repository asks for a GitHub account linked to Epic Games. license not verified. no_repo_signal.
- [HoloOcean ROS bridge](https://github.com/byu-holoocean/holoocean-ros) - ROS Bridge for HoloOcean MIT. active.
- [Python Vehicle Simulator](https://github.com/cybergalactic/PythonVehicleSimulator) - The Python Vehicle Simulator is software that supplements the textbook "Handbook of Marine Craft Hydrodynamics and Motion Control," 2nd Edition, by T. I. Fossen, published in 2021 by John Wiley & Sons Ltd. MIT. active.
- [ArduSub](https://www.ardusub.com/) - ArduSub license not verified. no_repo_signal.

## Space

Flight-qualified spacecraft buses, planetary rovers, ISS free-flyers, and Space ROS.

- [NASA JPL Open Source Rover](https://github.com/nasa-jpl/open-source-rover) - Scaled-down Apache-2.0 6-wheel rocker-bogie planetary rover build by NASA Jet Propulsion Laboratory for STEM and autonomy learning. Apache-2.0. active.
- [NASA JPL F´ (F Prime Flight Software)](https://github.com/nasa/fprime) - Flight-proven, component-driven C++ embedded framework deployed on Mars Ingenuity, CubeSats, and small spacecraft. Apache-2.0. active.
- [NASA Astrobee Robot Software](https://github.com/nasa/astrobee) - Onboard flight software, sparse vision localization, docking autonomy, and Gazebo simulator for NASA ISS free-flying Astrobee robots. Apache-2.0. maintained.
- [Space ROS](https://github.com/space-ros/space-ros) - Qualification-focused ROS 2 distribution built on Jazzy with static-analysis verification tooling for flight and lunar robotics. Licensed per package. active.
- [NASA Core Flight System (cFS)](https://github.com/nasa/cFS) - Reusable Apache-2.0 flight software framework deployed across flagship spacecraft, human spaceflight, and CubeSat missions. Apache-2.0. active.
- [F´ Ground Data System](https://github.com/nasa/fprime-gds) - F´ Python Ground Data System (GDS). Apache-2.0. active.
- [OceanWATERS](https://github.com/nasa/ow_simulator) - OceanWATERS license not verified. quiet.

## Humanoids

Bipedal locomotion, whole-body MPC, GPU sim-to-real RL, and generalist dexterous manipulation.

- [unitree_ros2](https://github.com/unitreerobotics/unitree_ros2) - Official BSD-3-Clause ROS 2 CycloneDDS SDK and message definitions for Unitree Go2 quadrupeds and G1/H1 humanoid robots. BSD-3-Clause. maintained.
- [Unitree RL Gym (Go2, H1, G1 Locomotion)](https://github.com/unitreerobotics/unitree_rl_gym) - Official BSD-3-Clause reinforcement learning locomotion training and sim-to-sim (Isaac Gym -> MuJoCo) deployment repo for Unitree robots. BSD-3-Clause. maintained.
- [OCS2 (Optimal Control for Switched Systems)](https://github.com/leggedrobotics/ocs2) - ETH Zurich legged robotics C++ toolbox solving continuous-time DDP, SQP-MPC, and whole-body torque control for quadrupeds and humanoids. BSD-3-Clause. active.
- [Unitree SDK2 (DDS Low-Level Interface)](https://github.com/unitreerobotics/unitree_sdk2) - BSD-3-Clause C++ CycloneDDS robotics SDK for real-time joint torque control and state feedback on Unitree G1 humanoids and Go2 quadrupeds. BSD-3-Clause. active.
- [NVIDIA Isaac GR00T](https://github.com/NVIDIA/Isaac-GR00T) - NVIDIA Isaac GR00T N1.7 -  A Foundation Model for Generalist Robots. Apache-2.0. active.
- [Unitree RL Lab](https://github.com/unitreerobotics/unitree_rl_lab) - This is a repository for reinforcement learning implementation for Unitree robots, based on IsaacLab. Apache-2.0. active.
- [unitree_mujoco](https://github.com/unitreerobotics/unitree_mujoco) - unitree_mujoco BSD-3-Clause. active.
- [Unitree XR Teleoperate](https://github.com/unitreerobotics/xr_teleoperate) - This repository implements teleoperation of the Unitree humanoid robot using XR Devices. license not verified. active.
- [unitree_lerobot](https://github.com/unitreerobotics/unitree_lerobot) - The unitree_il_lerobot open-source project is a modification of the LeRobot open-source training framework, enabling the training and testing of data collected using the dual-arm dexterous hands of Unitree's G1 robot. license not verified. active.
- [Berkeley Humanoid Lite](https://github.com/HybridRobotics/berkeley-humanoid-lite) - Codebase for Berkeley Humanoid Lite MIT. active.
- [rsl_rl](https://github.com/leggedrobotics/rsl_rl) - A fast and simple implementation of learning algorithms for robotics. license not verified. active.
- [legged_gym](https://github.com/leggedrobotics/legged_gym) - Isaac Gym Environments for Legged Robots license not verified. quiet.
- [Humanoid-Gym](https://github.com/roboterax/humanoid-gym) - Humanoid-Gym: Reinforcement Learning for Humanoid Robot with Zero-Shot Sim2Real Transfer https://arxiv.org/abs/2404.05695 license not verified. quiet.
- [grid_map](https://github.com/ANYbotics/grid_map) - Universal grid map library for mobile robotic mapping BSD-3-Clause. active.
- [elevation_mapping_cupy](https://github.com/leggedrobotics/elevation_mapping_cupy) - Elevation Mapping on GPU. MIT. active.
- [Spot ROS 2 Driver](https://github.com/rai-opensource/spot_ros2) - ROS 2 driver package for Boston Dynamics' Spot license not verified. active.
- [Spot SDK](https://github.com/boston-dynamics/spot-sdk) - Spot SDK repo license not verified. active.
- [CHAMP](https://github.com/chvmp/champ) - MIT Cheetah I Implementation BSD-3-Clause. quiet.
- [dex-skydive](https://github.com/wxx7777/dex-skydive) - Bimanual dexterous manipulation benchmark & cockpit for Unitree H2 + Dual Sharpa Wave (58-DoF) across NVIDIA Isaac Lab 2.3 RTX & MuJoCo 3.5 MIT. active.
- [UnifoLM-WBT-Dataset V3.0](https://huggingface.co/collections/unitreerobotics/unifolm-wbt-dataset-v30) - Unitree collection of G1 whole-body manipulation episodes. license not verified. no_repo_signal.
- [OlympicBench](https://olympicbench.com/) - Benchmark where agents write controllers for a simulated humanoid in Olympic events. license not verified. no_repo_signal.
- [HumanoidDojo Benchmark](https://humanoiddojo.github.io/) - Humanoid loco-manipulation benchmark with a public leaderboard. license not verified. no_repo_signal.

## Core stack

Shared middleware, simulation, perception, and control used across domains.

- [ROS 2 (Robot Operating System 2)](https://github.com/ros2/ros2) - Industry-standard open robotics middleware ecosystem built on DDS for modular, real-time multi-robot and autonomous systems. Licensed per package. active.
- [MoveIt 2](https://github.com/moveit/moveit2) - Leading open-source robotic manipulation platform in ROS 2 for inverse kinematics, collision-free motion planning, and real-time servoing. BSD-3-Clause. active.
- [ros2_control](https://github.com/ros-controls/ros2_control) - Real-time hardware abstraction and deterministic controller framework for ROS 2 actuators, transmissions, and sensors. Apache-2.0. active.
- [BehaviorTree.CPP](https://github.com/BehaviorTree/BehaviorTree.CPP) - Modern C++ library for reactive, modular behavior trees used across Nav2, industrial automation, and autonomous missions. MIT. active.
- [micro-ROS](https://github.com/micro-ROS/micro_ros_setup) - Official bridge bringing ROS 2 nodes, publishers, subscribers, and DDS-XRCE communication onto resource-constrained microcontrollers. Apache-2.0. active.
- [OpenCV](https://github.com/opencv/opencv) - Foundational open-source computer vision library for camera calibration, stereo geometry, feature tracking, and real-time image pipelines. Apache-2.0. active.
- [Point Cloud Library (PCL)](https://github.com/PointCloudLibrary/pcl) - Large-scale C++ library for 3D point-cloud filtering, segmentation, surface normals, ICP/NDT registration, and KdTree search. BSD-3-Clause. active.
- [Open3D](https://github.com/isl-org/Open3D) - Modern MIT-licensed library for 3D data processing, RGB-D reconstruction, point-cloud registration, and Python/C++ visualization. MIT. active.
- [OpenVINS](https://github.com/rpng/open_vins) - Research-grade MSCKF sliding-window Visual-Inertial Odometry platform with online camera-IMU extrinsic and time-offset calibration. GPL-3.0. maintained.
- [ORB-SLAM3](https://github.com/UZ-SLAMLab/ORB_SLAM3) - Versatile visual, visual-inertial, and multi-map SLAM library supporting monocular, stereo, and RGB-D pinhole and fisheye cameras. GPL-3.0. quiet.
- [Gazebo (gz-sim)](https://github.com/gazebosim/gz-sim) - Open-source robotics simulator with modular physics engines, realistic LiDAR/camera/IMU plugins, and native ROS 2 & PX4 integration. Apache-2.0. active.
- [MuJoCo](https://github.com/google-deepmind/mujoco) - High-precision C/C++ physics engine by Google DeepMind optimized for articulated contact dynamics, dexterous manipulation, and RL. Apache-2.0. active.
- [Webots](https://github.com/cyberbotics/webots) - Cross-platform open-source 3D robot simulator bundling a rich library of pre-built ground, aerial, and legged robot models with ROS 2 bridge. Apache-2.0. active.
- [NVIDIA Isaac Sim](https://github.com/isaac-sim/IsaacSim) - GPU-accelerated robotics simulator on NVIDIA Omniverse for physically accurate sensors, synthetic data generation, and Isaac Lab RL. Apache-2.0 (Code) / NVIDIA Omniverse EULA. active.
- [Cosys-AirSim](https://github.com/Cosys-Lab/Cosys-AirSim) - Actively maintained Unreal Engine 5 simulator for drones, autonomous cars, and multi-sensor robots continuing Microsoft AirSim. MIT. active.
- [Drake](https://github.com/RobotLocomotion/drake) - Model-based dynamics, trajectory optimization, Lyapunov verification, and multibody simulation toolbox from MIT/TRI. BSD-3-Clause. active.
- [CoppeliaSim](https://www.coppeliarobotics.com/) - Integrated robotics simulation environment featuring scriptable Lua/Python scenes, multiple physics engines, and ROS 2 interfaces. Dual (Edu / Pro / GPL-3.0 core). no_repo_signal.
- [LeRobot](https://github.com/huggingface/lerobot) - Open-source PyTorch robotics library by Hugging Face providing pretrained policies, datasets, and drivers for real-world AI manipulation. Apache-2.0. active.
- [SO-ARM100 (Standard Open Arm 100)](https://github.com/TheRobotStudio/SO-ARM100) - Low-cost, 3D-printable 6-DOF open-source robotic arm hardware design built for leader-follower teleoperation and LeRobot training. Apache-2.0. active.
- [Open Dynamic Robot Initiative (ODRI)](https://github.com/open-dynamic-robot-initiative/open_robot_actuator_hardware) - Open-source BSD-3-Clause quasi-direct-drive actuator modules and Solo-8/Solo-12 quadruped hardware designs. BSD-3-Clause. quiet.
- [MMDetection3D](https://github.com/open-mmlab/mmdetection3d) - OpenMMLab PyTorch toolbox for 3D object detection, LiDAR-camera fusion, and semantic segmentation across indoor and driving benchmarks. Apache-2.0. quiet.
- [NVIDIA Isaac ROS (Common)](https://github.com/NVIDIA-ISAAC-ROS/isaac_ros_common) - Hardware-accelerated CUDA/NITROS ROS 2 package foundation and Jetson development containers for high-throughput robotic perception. NVIDIA Isaac ROS License. active.
- [Octo](https://github.com/octo-models/octo) - Open-source MIT-licensed generalist transformer robot manipulation policy pretrained on 800k Open X-Embodiment trajectories. MIT. quiet.
- [Open X-Embodiment](https://github.com/google-deepmind/open_x_embodiment) - Large-scale collaborative open robotics dataset uniting 1M+ real robot manipulation trajectories across 22 robot embodiments. CC-BY-4.0 / Apache-2.0. active.
- [Intel RealSense Depth Cameras & ROS 2 Wrapper](https://github.com/realsenseai/realsense-ros) - Official Apache-2.0 ROS 2 driver for Intel RealSense D400-series RGB-D depth cameras and hardware-synced IMU streams. Apache-2.0. active.
- [Stereolabs ZED Stereo Camera & ROS 2 Wrapper](https://github.com/stereolabs/zed-ros2-wrapper) - Official Apache-2.0 ROS 2 driver for Stereolabs ZED 2i / ZED X stereo depth cameras, positional tracking, and spatial mapping. Apache-2.0 (wrapper) / proprietary ZED SDK. active.
- [Slamtec RPLIDAR & sllidar_ros2](https://github.com/Slamtec/sllidar_ros2) - Official BSD-2-Clause ROS 2 driver for Slamtec A1, A2, A3, S1, S2, and S3 2D scanning LiDAR sensors. BSD-2-Clause. quiet.
- [Livox 3D LiDAR & livox_ros_driver2](https://github.com/Livox-SDK/livox_ros_driver2) - Official MIT-licensed ROS/ROS 2 driver for Livox Mid-360 and HAP solid-state 3D LiDARs widely used in FAST-LIO2 and aerial mapping. MIT. active.
- [Jetson Containers (NVIDIA Jetson AI Lab)](https://github.com/dusty-nv/jetson-containers) - Modular MIT-licensed Docker containers for ROS 2, PyTorch, TensorRT, VLAs, and computer vision on NVIDIA Jetson Orin edge compute. MIT. active.
- [nuScenes Dataset & Devkit](https://github.com/nutonomy/nuscenes-devkit) - Full-sensor-suite urban autonomous driving benchmark (6 cameras, 32-beam LiDAR, 5 radars) with Apache-2.0 Python evaluation toolkit. Apache-2.0 (devkit) / non-commercial dataset. maintained.
- [KITTI Vision Benchmark Suite](https://www.cvlibs.net/datasets/kitti/) - Canonical outdoor stereo, 64-beam Velodyne LiDAR, visual odometry, and 3D object detection benchmark from Karlsruhe Institute of Technology. CC-BY-NC-SA-3.0. no_repo_signal.
- [EuRoC MAV Visual-Inertial Dataset](https://projects.asl.ethz.ch/datasets/doku.php?id=kmavvisualinertialdatasets) - Gold-standard ETH Zurich aerial micro-robot dataset with 20 Hz synchronized stereo frames, 200 Hz IMU, and Leica/Vicon ground truth. Academic Non-Commercial. no_repo_signal.
- [TUM RGB-D SLAM Dataset & Benchmark](https://cvg.cit.tum.de/data/datasets/rgbd-dataset) - CC-BY-4.0 Technical University of Munich indoor RGB-D camera, accelerometer, and motion-capture trajectory benchmark. CC-BY-4.0. no_repo_signal.
- [Official ROS 2 Documentation & Tutorials](https://github.com/ros2/ros2_documentation) - Canonical CC-BY-4.0 tutorials covering ROS 2 installation, CLI tools, C++/Python client libraries, URDF, tf2, and lifecycle nodes. CC-BY-4.0. active.
- [Nav2 Official Engineering Documentation](https://github.com/ros-navigation/docs.nav2.org) - Comprehensive Apache-2.0 documentation, tuning guides, plugin tutorials, and first-time robot setup manuals for Nav2. Apache-2.0. active.
- [Modern Robotics: Mechanics, Planning, and Control](http://modernrobotics.org) - Open-access textbook, Coursera specialization, video lectures, and Python/MATLAB code library by Kevin Lynch and Frank Park. Educational Open Access. no_repo_signal.
- [Articulated Robotics (ROS 2 Mobile Robot Series)](https://articulatedrobotics.xyz/) - Practical engineering blog and video walkthroughs by Josh Newans on building a real differential-drive ROS 2 robot from URDF to Nav2. license not verified. no_repo_signal.
- [OpenVLA (Vision-Language-Action Model)](https://github.com/openvla/openvla) - 7B open-source Vision-Language-Action model trained on Open X-Embodiment trajectories for generalizable multi-embodiment robot manipulation. MIT. quiet.
- [openpi (π₀ & π₀.₅ Robotics VLA)](https://github.com/Physical-Intelligence/openpi) - Open-source Physical Intelligence VLA checkpoints and JAX/PyTorch fine-tuning stack covering flow-matching π₀, π₀-FAST, and π₀.₅ models. Apache-2.0. maintained.
- [NVIDIA Isaac Lab](https://github.com/isaac-sim/IsaacLab) - GPU-accelerated unified robot learning framework built on Isaac Sim for parallel reinforcement learning, locomotion, and manipulation. BSD-3-Clause (Code) / Isaac Sim Runtime. active.
- [Genesis Physics & Robotics Platform](https://github.com/Genesis-Embodied-AI/genesis-world) - Python-first generative and GPU-accelerated multi-physics simulation platform for robotics, soft bodies, and embodied AI learning. Apache-2.0. active.
- [Pinocchio (Rigid-Body Dynamics Library)](https://github.com/stack-of-tasks/pinocchio) - Ultra-fast C++ and Python implementation of rigid-body dynamics algorithms and analytical derivatives for legged, humanoid, and arm control. BSD-2-Clause. active.
- [LeRobot PushT Benchmark Dataset](https://huggingface.co/datasets/lerobot/pusht) - Canonical Hugging Face Parquet + video manipulation benchmark dataset (lerobot/pusht) for diffusion and ACT robot policy benchmarking. MIT. no_repo_signal.
- [Rerun (Robotics Multimodal SDK & Viewer)](https://github.com/rerun-io/rerun) - Open-source Rust/Python/C++ SDK and native 3D multimodal viewer for visualizing point clouds, TF frames, cameras, plots, and robot episodes. Apache-2.0. active.
- [MCAP (ROS 2 Recording Container)](https://github.com/foxglove/mcap) - Modular, schema-embedded, high-speed container file format powering rosbag2 default recording and multi-framework telemetry playback. MIT. active.
- [MuJoCo Menagerie (Verified Robot Models)](https://github.com/google-deepmind/mujoco_menagerie) - Google DeepMind-curated collection of calibrated MJCF robot models (Franka, Unitree Go2/H1, UR5e, ALOHA, Shadow Hand) for MuJoCo. Apache-2.0 / Per-Model (MIT, BSD, Apache-2.0). active.
- [GTSAM (Factor Graph SLAM Library)](https://github.com/borglab/gtsam) - Georgia Tech C++/Python factor-graph optimization library powering LIO-SAM, Kimera-VIO, and iSAM2 real-time state estimation. BSD-3-Clause. active.
- [ros2_controllers](https://github.com/ros-controls/ros2_controllers) - Official production controller suite for ros2_control: diff_drive_controller, joint_trajectory_controller, tricycle, and effort/velocity PIDs. Apache-2.0. active.
- [ROS image_pipeline](https://github.com/ros-perception/image_pipeline) - Core ROS 2 camera calibration, monochrome/color rectification, depth registration, and stereo disparity processing pipeline. BSD-3-Clause. active.
- [MoveIt Task Constructor (MTC)](https://github.com/moveit/moveit_task_constructor) - Hierarchical multi-stage manipulation planning framework extending MoveIt 2 for complex pick, place, handover, and constrained workflows. BSD-3-Clause. active.
- [Luxonis DepthAI ROS 2 Driver](https://github.com/luxonis/depthai-ros) - Official ROS 2 driver suite for Luxonis OAK-D spatial AI and stereo depth cameras with on-device neural inference. MIT. active.
- [Ouster LiDAR ROS 2 Driver](https://github.com/ouster-lidar/ouster-ros) - Official ROS 2 driver for Ouster OS0, OS1, OS2, and OSDome digital 3D spinning LiDAR sensors. BSD-3-Clause. active.
- [ROBOTIS Dynamixel SDK](https://github.com/ROBOTIS-GIT/DynamixelSDK) - Official cross-language Protocol 1.0 & 2.0 actuator control SDK powering modular robotic arms, humanoids, and AMRs. Apache-2.0. active.
- [CCNY IMU Tools (Madgwick & Complementary Filters)](https://github.com/CCNYRoboticsLab/imu_tools) - Widely deployed ROS 2 package suite fusing 3-axis accelerometer, gyroscope, and magnetometer readings into quaternion orientation. GPL-3.0. active.
- [KISS-ICP (LiDAR Odometry Pipeline)](https://github.com/PRBonn/kiss-icp) - Zero-tuning, sensor-agnostic 3D LiDAR odometry pipeline delivering accurate real-time ego-motion across indoor and highway scenes. MIT. maintained.
- [FAST-LIO2 (Tightly-Coupled LiDAR-Inertial Odometry)](https://github.com/hku-mars/FAST_LIO) - Ultra-fast direct LiDAR-inertial SLAM running on Manifold iterated Kalman filter with ikd-Tree incremental mapping. GPL-2.0. active.
- [Isaac ROS Visual SLAM (cuVSLAM)](https://github.com/NVIDIA-ISAAC-ROS/isaac_ros_visual_slam) - GPU-accelerated stereo visual-inertial SLAM ROS 2 package powered by NVIDIA cuVSLAM for Jetson Orin and RTX systems. Apache-2.0 (Wrapper) / NVIDIA Isaac ROS Runtime. active.
- [PlotJuggler Telemetry Inspector](https://github.com/PlotJuggler/PlotJuggler) - High-performance C++ Qt time-series visualizer for ROS 2 bags, live DDS topics, MCAP recordings, and PX4 ULog flight logs. MPL-2.0. active.
- [Foxglove Multimodal Robotics SDK](https://github.com/foxglove/foxglove-sdk) - Unified Rust, C++, and Python SDK for logging high-throughput MCAP robotics data and streaming live visualization panels. MIT. active.
- [ros_gz (Official ROS 2 & Gazebo Bridge)](https://github.com/gazebosim/ros_gz) - Official bidirectional transport, image, URDF/SDF spawn, and sim-clock integration bridge between ROS 2 and modern Gazebo Sim. Apache-2.0. active.
- [Bullet3 & PyBullet Physics Engine](https://github.com/bulletphysics/bullet3) - Open-source C++ rigid-body, soft-body, and PyBullet Python URDF/SDF simulator powering thousands of locomotion and manipulation benchmarks. Zlib. active.
- [ETH ASL Kalibr (Camera-IMU Calibration Toolbox)](https://github.com/ethz-asl/kalibr) - Gold-standard multi-camera intrinsic/extrinsic and camera-to-IMU spatial-temporal calibration suite for SLAM and VIO rigs. BSD-4-Clause. quiet.
- [MuJoCo MPC (MJPC Predictive Control)](https://github.com/google-deepmind/mujoco_mpc) - Interactive real-time predictive control framework from Google DeepMind running iLQG, gradient-descent, and MPPI over MuJoCo physics. Apache-2.0. active.
- [Google Brax (JAX Accelerated Physics & RL)](https://github.com/google/brax) - Massively parallel rigid-body physics engine written natively in JAX for thousands-of-envs-per-second reinforcement learning. Apache-2.0. active.
- [ROS 2 rmw_zenoh Middleware](https://github.com/ros2/rmw_zenoh) - Official Eclipse Zenoh RMW implementation for ROS 2 delivering low-overhead discovery over Wi-Fi, cellular WAN, and multi-robot fleets. Apache-2.0. active.
- [Universal Robots ROS 2 Driver](https://github.com/UniversalRobots/Universal_Robots_ROS2_Driver) - Universal Robots ROS2 driver supporting CB3 and e-Series BSD-3-Clause. active.
- [Franka ROS 2](https://github.com/frankarobotics/franka_ros2) - ROS 2 integration for Franka research robots Apache-2.0. active.
- [Kinova Kortex ROS 2](https://github.com/Kinovarobotics/ros2_kortex) - ROS2 driver for the Gen3 Kinova robot arm license not verified. active.
- [OpenMANIPULATOR](https://github.com/ROBOTIS-GIT/open_manipulator) - AI Manipulator and Open Manipulator Apache-2.0. active.
- [OMPL](https://github.com/ompl/ompl) - The Open Motion Planning Library (OMPL) license not verified. active.
- [cuRobo](https://github.com/NVlabs/curobo) - CUDA Accelerated Robot Library Apache-2.0. active.
- [Diffusion Policy](https://github.com/real-stanford/diffusion_policy) - [RSS 2023] Diffusion Policy Visuomotor Policy Learning via Action Diffusion MIT. quiet.
- [ACT](https://github.com/tonyzhaozh/act) - ACT MIT. quiet.
- [ALOHA](https://github.com/tonyzhaozh/aloha) - ALOHA MIT. quiet.
- [UMI](https://github.com/real-stanford/universal_manipulation_interface) - Universal Manipulation Interface: In-The-Wild Robot Teaching Without In-The-Wild Robots MIT. active.
- [ManiSkill](https://github.com/mani-skill/ManiSkill) - Manipulation Skill Framework, an open source GPU parallelized robotics simulator and benchmark Apache-2.0. active.
- [robosuite](https://github.com/ARISE-Initiative/robosuite) - robosuite: A Modular Simulation Framework and Benchmark for Robot Learning license not verified. active.
- [robomimic](https://github.com/ARISE-Initiative/robomimic) - robomimic: A Modular Framework for Robot Learning from Demonstration MIT. active.
- [DROID Dataset](https://github.com/droid-dataset/droid) - Distributed Robot Interaction Dataset. license not verified. quiet.
- [BridgeData V2](https://github.com/rail-berkeley/bridge_data_v2) - BridgeData V2 robot manipulation dataset from the RAIL lab at UC Berkeley. MIT. quiet.
- [FoundationPose](https://github.com/NVlabs/FoundationPose) - [CVPR 2024 Highlight] FoundationPose: Unified 6D Pose Estimation and Tracking of Novel Objects license not verified. active.
- [GraspGen](https://github.com/NVlabs/GraspGen) - Official repo for GraspGen: A Diffusion-based Framework for 6-DOF Grasping license not verified. active.
- [LIO-SAM](https://github.com/TixiaoShan/LIO-SAM) - LIO-SAM: Tightly-coupled Lidar Inertial Odometry via Smoothing and Mapping BSD-3-Clause. active.
- [GLIM](https://github.com/koide3/glim) - GLIM: versatile and extensible point cloud-based 3D localization and mapping framework MIT. active.
- [KISS-SLAM](https://github.com/PRBonn/kiss-slam) - A LiDAR SLAM system that just works MIT. active.
- [FAST-LIVO2](https://github.com/hku-mars/FAST-LIVO2) - FAST-LIVO2: Fast, Direct LiDAR-Inertial-Visual Odometry GPL-2.0. active.
- [RTAB-Map](https://github.com/introlab/rtabmap) - RTAB-Map library and standalone application license not verified. active.
- [Kimera-VIO](https://github.com/MIT-SPARK/Kimera-VIO) - Visual Inertial Odometry with SLAM capabilities and 3D Mesh generation. BSD-2-Clause. active.
- [Hydra](https://github.com/MIT-SPARK/Hydra) - A system for building 3D Scene Graphs from sensor data in real-time BSD-2-Clause. active.
- [nvblox for ROS](https://github.com/NVIDIA-ISAAC-ROS/isaac_ros_nvblox) - NVIDIA-accelerated 3D scene reconstruction and Nav2 local costmap provider using nvblox Apache-2.0. active.
- [evo](https://github.com/MichaelGrupp/evo) - Python package for the evaluation of odometry and SLAM GPL-3.0. active.
- [SAM 2](https://github.com/facebookresearch/sam2) - The repository provides code for running inference with the Meta Segment Anything Model 2 (SAM 2), links for downloading the trained model checkpoints, and example notebooks that show how to use the model. Apache-2.0. active.
- [Depth Anything V2](https://github.com/DepthAnything/Depth-Anything-V2) - [NeurIPS 2024] Depth Anything V2. A More Capable Foundation Model for Monocular Depth Estimation Apache-2.0. active.
- [FoundationStereo](https://github.com/NVlabs/FoundationStereo) - [CVPR 2025 Best Paper Nomination] FoundationStereo: Zero-Shot Stereo Matching license not verified. quiet.
- [VGGT](https://github.com/facebookresearch/vggt) - [CVPR 2025 Best Paper Award] VGGT: Visual Geometry Grounded Transformer license not verified. active.
- [COLMAP](https://github.com/colmap/colmap) - COLMAP - Structure-from-Motion and Multi-View Stereo license not verified. active.
- [MuJoCo Playground](https://github.com/google-deepmind/mujoco_playground) - An open-source library for sim and real robot demos curated by the MuJoCo team. Apache-2.0. active.
- [MuJoCo Warp](https://github.com/google-deepmind/mujoco_warp) - GPU-optimized version of the MuJoCo physics simulator, designed for NVIDIA hardware. Apache-2.0. active.
- [Newton](https://github.com/newton-physics/newton) - An open-source, GPU-accelerated physics simulation engine built upon NVIDIA Warp, specifically targeting roboticists and simulation researchers. Apache-2.0. active.
- [BEHAVIOR-1K](https://github.com/StanfordVL/BEHAVIOR-1K) - BEHAVIOR-1K: a platform for accelerating Embodied AI research. Join our Discord for support: https://discord.gg/bccR5vGFEx MIT. active.
- [Ceres Solver](https://github.com/ceres-solver/ceres-solver) - A large scale non-linear optimization library license not verified. active.
- [CasADi](https://github.com/casadi/casadi) - CasADi is a symbolic framework for numeric optimization implementing automatic differentiation in forward and reverse modes on sparse matrix-valued computational graphs. It supports self-contained C-code generation and interfaces state-of-the-art codes such as SUNDIALS, IPOPT etc. It can be used from C++, Python, Matlab/Octave, Julia or Javascript LGPL-3.0. active.
- [acados](https://github.com/acados/acados) - Fast and embedded solvers for nonlinear optimal control and nonlinear model predictive control license not verified. active.
- [Crocoddyl](https://github.com/loco-3d/crocoddyl) - Crocoddyl is an optimal control library for robot control under contact sequence. Its solver is based on various efficient Differential Dynamic Programming (DDP)-like algorithms BSD-3-Clause. active.
- [Robotics Toolbox for Python](https://github.com/petercorke/robotics-toolbox-python) - Robotics Toolbox for Python MIT. active.
- [VINS-Mono](https://github.com/HKUST-Aerial-Robotics/VINS-Mono) - A Robust and Versatile Monocular Visual-Inertial State Estimator GPL-3.0. quiet.
- [LVI-SAM](https://github.com/TixiaoShan/LVI-SAM) - LVI-SAM: Tightly-coupled Lidar-Visual-Inertial Odometry via Smoothing and Mapping BSD-3-Clause. quiet.
- [gz_ros2_control](https://github.com/ros-controls/gz_ros2_control) - Connect the latest version of Gazebo with ros2_control. Apache-2.0. active.
- [ros2_control_demos](https://github.com/ros-controls/ros2_control_demos) - This repository aims at providing examples to illustrate ros2_control and ros2_controllers Apache-2.0. active.
- [Fast DDS](https://github.com/eProsima/Fast-DDS) - The most complete DDS - Proven: Plenty of success cases. Looking for commercial support? Contact info@eprosima.com Apache-2.0. active.
- [Zenoh](https://github.com/eclipse-zenoh/zenoh) - zenoh unifies data in motion, data in-use, data at rest and computations. It carefully blends traditional pub/sub with geo-distributed storages, queries and computations, while retaining a level of time and space efficiency that is well beyond any of the mainstream stacks. license not verified. active.
- [micro-ROS Arduino](https://github.com/micro-ROS/micro_ros_arduino) - micro-ROS library for Arduino Apache-2.0. active.
- [Python Control Systems Library](https://github.com/python-control/python-control) - The Python Control Systems Library is a Python module that implements basic operations for analysis and design of feedback control systems. BSD-3-Clause. active.
- [SenseNova-RoboRSI-27B](https://github.com/OpenSenseNova/SenseNova-RoboRSI) - A unified framework for building, evaluating, and recursively improving embodied agents. 🚀 Apache-2.0. active.
- [InSpatio-R2S2R](https://github.com/inspatio/InSpatio-R2S2R) - An open-source Real-to-Sim-to-Real system for robot manipulation, from workcell reconstruction and simulated demonstrations to real-robot deployment. Apache-2.0. active.
- [AA-LIO](https://github.com/yandanshu/AA-LIO) - AA-LIO: Axis-Aware LiDAR-Inertial Odometry for Dynamic and Geometrically Degenerate Road Tunnels BSD-3-Clause. active.
- [ETA-RL-27B](https://github.com/OpenMOSS/OpenETA-RL) - OpenETA-RL: Embodied Agent RLVR Core, Clean MCP Evaluation, and Real-Robot Control Runtime license not verified. active.
- [Kairos 3.2](https://github.com/kairos-agi/kairos32) - Kairos3.2: an agent-native foundation world-action model. Apache-2.0. active.
- [Phai-E1](https://huggingface.co/PhaiModelLab/Phai-E1) - Phai robotics model card on Hugging Face. license not verified. no_repo_signal.

## Books and courses

### Ground Robotics

- [Probabilistic Robotics](https://mitpress.mit.edu/9780262201629/probabilistic-robotics/) - Foundational Bayes filter, EKF, particle filter (AMCL), and GraphSLAM mathematical reference.
- [State Estimation for Robotics](https://asrl.utias.utoronto.ca/~tdb/bib/barfoot_ser17.pdf) - Modern Lie-group SO(3)/SE(3) batch estimation and sliding-window filter formulations used in production SLAM.
- [Introduction to Autonomous Mobile Robots](https://mitpress.mit.edu/9780262015356/introduction-to-autonomous-mobile-robots/) - Accessible introduction to wheel kinematics, sensors, localization, and cognitive navigation.
- [CSC477 — Introduction to Mobile Robotics (Fall 2026)](https://csc477.github.io/2026F_website/) - Current 2026 syllabus covering wheel kinematics, EKF localization, occupancy mapping, and path planning.
- [Robot Mapping & Photogrammetry Lectures](https://www.ipb.uni-bonn.de/teaching/) - Gold-standard video lectures on EKF SLAM, FastSLAM, Least-Squares Graph SLAM, and ICP scan registration.
- [Autonomous Mobile Robots](https://asl.ethz.ch/education/lectures/autonomous_mobile_robots.html) - Classic university curriculum aligning theory with hardware lab assignments.

### Aerial Robotics

- [Small Unmanned Aircraft: Theory and Practice](https://press.princeton.edu/books/hardcover/9780691149219/small-unmanned-aircraft) - The definitive textbook on fixed-wing dynamics, Dubins paths, vector-field following, and EKF guidance.
- [Introduction to Multicopter Design and Control](https://doi.org/10.1007/978-981-10-3382-7) - Practical propulsion selection, cascade PID control, and PX4/Simulink modeling for multirotors.
- [Visual Navigation for Autonomous Vehicles (VNAV)](https://vnav.mit.edu/) - Rigorous visual-inertial odometry, trajectory optimization, and onboard drone state estimation course.
- [ROS-Aerial Working Group Education Landscape](https://github.com/ROS-Aerial/aerial_robotic_landscape) - Curated open map comparing PX4, ArduPilot, Crazyflie, simulation bridges, and aerial hardware.
- [PX4 Autopilot Official Development & Offboard Docs](https://docs.px4.io/main/en/) - Up-to-date uXRCE-DDS ROS 2 architecture, EKF2 tuning, and safety fail-safe parameters.

### Water & Subsea Robotics

- [Handbook of Marine Craft Hydrodynamics and Motion Control](https://doi.org/10.1002/9781119994138) - The global reference for 6-DOF marine equations of motion, wave disturbances, and thruster allocation.
- [Underwater Robots (Springer Tracts in Advanced Robotics)](https://doi.org/10.1007/978-3-319-77899-0) - Detailed mathematical treatment of fault-tolerant thruster allocation, manipulator-vehicle coupling, and subsea docking.
- [MIT 2.680 — Marine Autonomy, Sensing & Communications](https://oceanai.mit.edu/2.680/syllabus/) - Premier university course on MOOS-IvP autonomy behaviors, acoustic communications, and multi-USV/UUV COLREGS missions.
- [MOOS-IvP Open Autonomy Documentation & Helm Guide](https://oceanai.mit.edu/moos-ivp/pmwiki/pmwiki.php) - Standard non-ROS behavior-based backseat autonomy architecture used on naval and research AUVs.
- [ArduSub & Blue Robotics Developer Guides](https://www.ardusub.com/) - Hands-on setup from dry-bench ESC testing through BlueOS extensions and tether network configuration.

### Space & Planetary Robotics

- [NASA Core Flight System (cFS) & F Prime Architecture Manuals](https://nasa.github.io/fprime/) - Official flight-proven software architecture guides covering OSAL, component code generation, and fault management.
- [Space Robotics (Chapter 55 — Springer Handbook of Robotics)](https://doi.org/10.1007/978-3-319-32552-1) - Foundational reference on orbital free-flyers, continuum capture dynamics, and planetary mobility mechanisms.
- [Stanford AA274A — Principles of Robot Autonomy I](https://web.stanford.edu/class/aa274a/) - Covers aerospace autonomy pipelines from kinematics and EKF state estimation to probabilistic planning and vision.
- [MIT 16.410 — Principles of Autonomy and Decision Making](https://ocw.mit.edu/courses/16-410-principles-of-autonomy-and-decision-making-fall-2010/) - Classic spacecraft model-based reasoning, temporal planning, and fault-diagnostic executives.
- [Space ROS Curated Ecosystem & Awesome Space Robotics](https://space.ros.org/) - Traceable ROS 2 Jazzy space qualification builds alongside Space ROS & regolith simulation repos.

### Humanoids & Legged Robotics

- [Underactuated Robotics: Algorithms for Walking, Running, Swimming, Flying, and Manipulation](https://underactuated.csail.mit.edu/) - Open web textbook with executable notebooks covering SLIP walkers, LQR, trajectory optimization, and RL.
- [Robotic Manipulation: Perception, Planning, and Control](https://manipulation.csail.mit.edu/) - Open companion text bridging 3D pose estimation, force control, and diffusion/VLA imitation learning.
- [Rigid Body Dynamics Algorithms](https://doi.org/10.1007/978-1-4899-7560-7) - The mathematical bible for Featherstone ABA/RNEA spatial vector algebra powering Pinocchio and MuJoCo.
- [Stanford CS223A — Introduction to Robotics](https://web.stanford.edu/class/cs223a/) - Canonical whole-body operational space formulation, dynamics, and multi-DOF manipulator kinematics.
- [SKKU IsaacLab Hands-On RL Tutorial](https://github.com/Lab-of-AI-and-Robotics/IsaacLab-Tutorial) - Step-by-step GPU vectorized locomotion and policy training workflow using current Isaac Lab APIs.
- [MIT Underactuated Robotics Video Lectures](https://underactuated.csail.mit.edu/) - Full recorded lecture series matched chapter-for-chapter with the open textbook.

## Library

### Foundations

- [The Linux command line for beginners](https://ubuntu.com/tutorials/command-line-for-beginners) - Canonical Ubuntu. Free. Start here if the terminal is new. ROS 2 installs and launches assume you can read a shell command.
- [Install WSL](https://learn.microsoft.com/en-us/windows/wsl/install) - Microsoft. Free. Windows path to a Linux environment. Check the ROS 2 install docs for the Ubuntu release that matches the distro you chose.
- [Pro Git](https://git-scm.com/book/en/v2) - Git. Open text. Version control for robot code, configs, and recorded bags. Commit a working state before a bring-up change.
- [The Python Tutorial](https://docs.python.org/3/tutorial/) - Python Software Foundation. Free. The usual first language for ROS 2 scripts, notebooks, and learning code.
- [Learn C++](https://www.learncpp.com/) - LearnCpp.com. Free. Needed once you leave Python nodes and read Nav2, MoveIt, or ros2_control source.
- [Docker guides](https://docs.docker.com/learn/) - Docker. Free. Use containers to keep ROS 2, Ubuntu, and simulator versions paired. The workbench matrix can emit a Dockerfile.
- [ROS 2 Jazzy installation](https://docs.ros.org/en/jazzy/Installation.html) - Open Robotics. Free. Official install steps for a current LTS release. Pair the Ubuntu version in the compatibility matrix before you run them.

### Math

- [18.06 Linear Algebra](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/) - MIT OpenCourseWare. Free. Vectors, matrices, and least squares. Enough to read transforms, Jacobians, and estimation notes without panic.
- [Essence of Linear Algebra](https://www.3blue1brown.com/topics/linear-algebra) - 3Blue1Brown. Free. Visual companion to the matrix algebra used in frames, cameras, and planners.
- [16-811 Math Fundamentals for Robotics](https://www.cs.cmu.edu/~me/811/) - Carnegie Mellon University. Free. Robotics-facing math course page from Michael Erdmann. Use it after basic linear algebra.
- [Modern Robotics](https://hades.mech.northwestern.edu/index.php/Modern_Robotics) - Northwestern University. Open text. Lynch and Park. Configuration space, kinematics, dynamics, planning, and control. The catalog also keeps this title as a checked stack record.
- [Planning Algorithms](https://lavalle.pl/planning/) - Steven M. LaValle. Open text. Motion planning reference. Read the chapters that match the planner you are about to configure.

### Courses

- [Robot Academy](https://robotacademy.net.au/) - Queensland University of Technology. Free. Peter Corke’s short lessons on robot geometry, vision, and control. A practical first course if a full university term is too long.
- [Modern Robotics specialization](https://www.coursera.org/specializations/modernrobotics) - Northwestern University on Coursera. Course page. Structured path through the Modern Robotics book. Check the destination page for audit and paid options.
- [CS223A Introduction to Robotics](https://cs.stanford.edu/groups/manips/teaching/cs223a/) - Stanford University. Free. Kinematics and robot modeling. The older Stanford Engineering Everywhere recording is still online at see.stanford.edu/Course/CS223A.
- [MIT OpenCourseWare robotics search](https://ocw.mit.edu/search/?q=robotics) - MIT. Free. Index of MIT robotics courses. Finish one course rather than opening every result.
- [Underactuated Robotics](https://underactuated.csail.mit.edu/) - MIT CSAIL. Open text. Russ Tedrake. Walking, flying, and manipulation when the robot cannot command every degree of freedom.
- [Robotic Manipulation](https://manipulation.csail.mit.edu/) - MIT CSAIL. Open text. Perception, planning, and control for arms. Use this after frames and a simulator are familiar.
- [Programming for Robotics — ROS](https://rsl.ethz.ch/education-students/lectures/ros.html) - ETH Zurich RSL. Free. University ROS programming course page. Check the listed ROS generation before you copy an install command.
- [Real World Robotics](https://rwr.ethz.ch/) - ETH Zurich. Free. Course site for bringing robot software onto real platforms. Read the hardware notes before you treat a lab demo as a field result.
- [Autonomous Mobile Robots](https://asl.ethz.ch/education/lectures/autonomous_mobile_robots.html) - ETH Zurich ASL. Free. Mobile robot lecture page already recorded on the Ground domain.
- [CSC477 Introduction to Mobile Robotics](https://csc477.github.io/2026F_website/) - University of Toronto. Free. Fall 2026 course site recorded on the Ground domain.
- [SLAM course playlist](https://www.youtube.com/playlist?list=PLgnQpQtFTOGQECnBvZSV61oxTrkPut-nc) - Cyrill Stachniss. Free. Lecture playlist on mapping and localization. Pair it with the SLAM path and a recorded dataset, not a new robot.
- [CS 287 Advanced Robotics](https://people.eecs.berkeley.edu/~pabbeel/cs287-fa19/) - UC Berkeley. Free. Fall 2019 course archive from Pieter Abbeel. Useful notes; not a current term page.
- [Deep Learning for Robotics](https://16-884.github.io/) - CMU Robotics Institute. Free. Take this after a simulator and a perception stack already run. It is not a first robotics course.
- [Self-Driving Cars specialization](https://www.coursera.org/specializations/self-driving-cars) - University of Toronto on Coursera. Course page. Perception, planning, and control for road vehicles. Check the destination page for access terms.
- [Duckietown](https://duckietown.com/) - Duckietown. Course page. Small autonomous-driving teaching platform with simulation and course material. Check the destination page for hardware and enrolment terms.
- [Teaching robotics with a simulator](https://ulgrobotics.github.io/trs/index.html) - University of Liège. Free. Open course recipe that starts in simulation. Matches the rule used on this site: finish a simulated workflow before hardware.
- [AA274A Principles of Robot Autonomy I](https://web.stanford.edu/class/aa274a/) - Stanford University. Free. Autonomy course already recorded on the Space domain.
- [Visual Navigation for Autonomous Vehicles](https://vnav.mit.edu/) - MIT SPARK Lab. Free. Visual navigation course already recorded on the Air domain.
- [2.680 Marine Autonomy, Sensing and Communications](https://oceanai.mit.edu/2.680/syllabus/) - MIT. Free. Marine autonomy syllabus already recorded on the Water domain.

### Official docs

- [ROS 2 Jazzy documentation](https://docs.ros.org/en/jazzy/) - Open Robotics. Free. Current LTS docs. Start with the beginner tutorials: nodes, topics, services, and packages.
- [ROS 2 Lyrical documentation](https://docs.ros.org/en/lyrical/) - Open Robotics. Free. Docs for the newer non-LTS release. Use the compatibility matrix before you mix Lyrical with a Jazzy tutorial.
- [ROS 2 Kilted documentation](https://docs.ros.org/en/kilted/) - Open Robotics. Free. Kilted support ended on 30 Nov 2026. Keep this page for reading old workspaces, not for a new install.
- [ROS 2 Jazzy tutorials](https://docs.ros.org/en/jazzy/Tutorials.html) - Open Robotics. Free. Official tutorial index. Finish the beginner set before a Nav2 or MoveIt demo.
- [Nav2 documentation](https://docs.nav2.org/) - Open Navigation. Free. Navigation stack docs. Read the costmap and behavior-tree pages beside the Nav2 catalog record.
- [MoveIt 2 documentation](https://moveit.picknik.ai/) - PickNik. Free. Arm motion planning docs. Check the MoveIt 2 catalog record for license and ROS notes.
- [ros2_control documentation](https://control.ros.org/) - ros-controls. Free. Hardware interfaces and controllers. Pair this with the URDF guide before you command a real joint.
- [Gazebo documentation](https://gazebosim.org/docs/) - Open Robotics. Free. Current Gazebo docs. Gazebo Classic 11 ended on 29 Jan 2025; do not start a new project on Classic.
- [PX4 user and developer guide](https://docs.px4.io/main/en/) - Dronecode. Free. Flight-stack docs. Frame conventions matter: read the PX4 path before an offboard ROS 2 command.
- [micro-ROS](https://micro.ros.org/) - micro-ROS. Free. ROS 2 on microcontrollers. Use it when the robot computer is not a full Linux board.
- [MAVLink developer guide](https://mavlink.io/en/) - MAVLink. Free. Message set used by PX4 and ArduPilot links. Keep it beside the aerial and underwater stacks.
- [ArduSub developer guides](https://www.ardusub.com/) - Blue Robotics. Free. Underwater vehicle docs already recorded on the Water domain.
- [REP-103 Standard units and coordinate conventions](https://www.ros.org/reps/rep-0103.html) - ROS. Free. SI units and the ROS body-frame convention. Read this before you trust a pose from another stack.
- [REP-105 Coordinate frames for mobile platforms](https://www.ros.org/reps/rep-0105.html) - ROS. Free. map, odom, and base_link. Most navigation bugs on this site start with a broken frame tree.
- [tf2 tutorials](https://docs.ros.org/en/jazzy/Tutorials/Intermediate/Tf2/Tf2-Main.html) - Open Robotics. Free. How ROS 2 stores and looks up transforms. Use the workbench TF tree tool after these pages.
- [ROS Index](https://index.ros.org/) - Open Robotics. Free. Package index for ROS and ROS 2. Check the distro filter before you install a package from an old tutorial.
- [MoveIt 2 Tutorials](https://moveit.picknik.ai/main/doc/tutorials/tutorials.html) - MoveIt. Free. Official MoveIt 2 tutorials for planning, perception, and robot setup.

### Starter projects

- [TurtleBot 4 user manual](https://turtlebot.github.io/turtlebot4-user-manual/) - TurtleBot. Free. Documented starter platform. Reproduce one simulated or recorded demo before you add more stacks.
- [NASA JPL Open Source Rover](https://github.com/nasa-jpl/open-source-rover) - NASA JPL. Free. Open rover build already in the beginner starter kit. Read the repository docs for the current hardware bill.
- [PythonRobotics](https://github.com/AtsushiSakai/PythonRobotics) - Atsushi Sakai. Free. Readable Python implementations of localization, planning, and control. Good after the math pages, before a full ROS stack.
- [RoboRacer](https://roboracer.ai/) - RoboRacer. Course page. The former F1TENTH site now resolves here. Use it as an autonomous-racing teaching project and check the current course terms on the destination page.
- [LeRobot](https://github.com/huggingface/lerobot) - Hugging Face. Free. Open robot-learning codebase. Start it after a simulator and a recorded dataset workflow, not as the first ROS install.

### Books

- [State Estimation for Robotics](https://asrl.utias.utoronto.ca/~tdb/bib/barfoot_ser17.pdf) - Timothy D. Barfoot. Open text. Open PDF already recorded on the Ground domain. Lie-group estimation used in production SLAM.
- [Probabilistic Robotics](https://mitpress.mit.edu/9780262201629/probabilistic-robotics/) - MIT Press. Publisher. Thrun, Burgard, and Fox. Bayes filters, particle filters, and GraphSLAM. The publisher page blocked an automated check on 25 Dec 2026; confirm access on the destination site.
- [Introduction to Autonomous Mobile Robots](https://mitpress.mit.edu/9780262015356/introduction-to-autonomous-mobile-robots/) - MIT Press. Publisher. Siegwart, Nourbakhsh, and Scaramuzza. The publisher page blocked an automated check on 25 Dec 2026; confirm access on the destination site.
- [Small Unmanned Aircraft: Theory and Practice](https://press.princeton.edu/books/hardcover/9780691149219/small-unmanned-aircraft) - Princeton University Press. Publisher. Air-domain textbook already recorded on this site. The publisher page blocked an automated check on 25 Dec 2026; confirm access on the destination site.
- [Feedback Systems](https://fbswiki.org/wiki/index.php/FBS) - Åström and Murray. Open text. Feedback Systems, second edition, with the public text and examples.
- [Robotics, Vision and Control (Python)](https://github.com/petercorke/RVC3-python) - Peter Corke. Companion code. Python companion code for Robotics, Vision and Control, 3rd edition.

### Directories

- [Robotics coursework list](https://github.com/mithi/robotics-coursework) - mithi. Free. Large public list of courses, books, and hands-on links. This wiki does not re-check every outbound item on that list.
- [Get Into Robotics](https://getintorobotics.com/) - Akshet Patel. Free. Curated learning library with a start path: one course, one simulator, one open-source demo, then ROS 2.
- [Getting started as a robotics software engineer](https://mikelikesrobots.github.io/blog/getting-started-robot-sw-eng/) - Mike Likes Robots. Free. Beginner essay: learn to program, use Git and Linux, then ROS and simulation. Hardware comes after that.
- [Awesome Humanoid Robot Learning](https://github.com/YanjieZe/awesome-humanoid-robot-learning) - Yanjie Ze. Free. Paper list for humanoid robot learning, grouped by task.
- [Awesome Robotics Libraries](https://github.com/jslee02/awesome-robotics-libraries) - Jeongseok Lee. Free. Curated list of robotics libraries.

### Paid training

- [The Construct](https://www.theconstruct.ai/) - The Construct. Paid. Paid robotics courses and browser labs. Useful if you want a hosted ROS environment. This site does not resell or verify those courses.
- [Learn Robotics & AI](https://www.learnroboticsandai.com/) - Learn Robotics & AI. Paid. Paid program covering Linux, Git, Docker, Python, C++, math, ROS 2, and project niches. Check the destination page for current enrolment terms.
- [ROS-Industrial Training](https://industrial-training-master.readthedocs.io) - ROS-Industrial. Free. ROS-Industrial training exercises for industrial manipulators.

### Communities

- [Open Robotics Discourse](https://discourse.openrobotics.org/) - Open Robotics. Free. Community forum for ROS and Open Robotics projects.
- [Robotics Stack Exchange](https://robotics.stackexchange.com/) - Stack Exchange. Free. Question and answer site for robotics engineering.

## Landmark papers

- [Robot Operating System 2: Design, Architecture, and Uses In The Wild](https://arxiv.org/abs/2211.07752) - Steve Macenski, Tully Foote, Brian Gerkey, Chris Lalancette. 2022-11-14. Describes the ROS 2 architecture that current robot middleware, navigation, and manipulation stacks build on. Related stacks: [ROS 2 (Robot Operating System 2)](https://github.com/ros2/ros2), [Official ROS 2 Documentation & Tutorials](https://github.com/ros2/ros2_documentation).
- [The Marathon 2: A Navigation System](https://arxiv.org/abs/2003.00368) - Steve Macenski, Francisco Martín, Ruffin White, Jonatan Ginés Clavero. 2020-03-01. Introduces Nav2, the ROS 2 navigation system used for mapping, planning, and control on mobile robots. Related stacks: [Nav2 (ROS 2 Navigation Framework)](https://github.com/ros-navigation/navigation2), [Nav2 Official Engineering Documentation](https://github.com/ros-navigation/docs.nav2.org).
- [Sampling-based Algorithms for Optimal Motion Planning](https://arxiv.org/abs/1105.1186) - Sertac Karaman, Emilio Frazzoli. 2011-05-05. Introduces RRT*, an asymptotically optimal sampling-based planner used across robot motion-planning libraries. Related stacks: [OMPL](https://github.com/ompl/ompl), [MoveIt 2](https://github.com/moveit/moveit2).
- [ORB-SLAM3: An Accurate Open-Source Library for Visual, Visual-Inertial and Multi-Map SLAM](https://arxiv.org/abs/2007.11898) - Carlos Campos, Richard Elvira, Juan J. Gómez Rodríguez, José M. M. Montiel. 2020-07-23. Presents a visual, visual-inertial, and multi-map SLAM library that remains a reference for camera-based localization. Related stacks: [ORB-SLAM3](https://github.com/UZ-SLAMLab/ORB_SLAM3).
- [FAST-LIO2: Fast Direct LiDAR-inertial Odometry](https://arxiv.org/abs/2107.06829) - Wei Xu, Yixi Cai, Dongjiao He, Jiarong Lin. 2021-07-14. Shows a fast direct LiDAR-inertial odometry method used for mapping rigs and onboard localization. Related stacks: [FAST-LIO2 (Tightly-Coupled LiDAR-Inertial Odometry)](https://github.com/hku-mars/FAST_LIO), [Livox 3D LiDAR & livox_ros_driver2](https://github.com/Livox-SDK/livox_ros_driver2).
- [LIO-SAM: Tightly-coupled Lidar Inertial Odometry via Smoothing and Mapping](https://arxiv.org/abs/2007.00258) - Tixiao Shan, Brendan Englot, Drew Meyers, Wei Wang. 2020-07-01. Presents tightly coupled LiDAR-inertial odometry with smoothing and mapping for ground and aerial robots. Related stacks: [LIO-SAM](https://github.com/TixiaoShan/LIO-SAM), [GTSAM (Factor Graph SLAM Library)](https://github.com/borglab/gtsam).
- [EGO-Planner: An ESDF-free Gradient-based Local Planner for Quadrotors](https://arxiv.org/abs/2008.08835) - Xin Zhou, Zhepei Wang, Hongkai Ye, Chao Xu. 2020-08-20. Describes an ESDF-free local planner for quadrotors that later aerial planning stacks still cite. Related stacks: [EGO-Planner-v2 (Swarm Playground)](https://github.com/ZJU-FAST-Lab/EGO-Planner-v2), [Fast-Planner (Aerial Kinodynamic Trajectory Planner)](https://github.com/HKUST-Aerial-Robotics/Fast-Planner).
- [Learning agile and dynamic motor skills for legged robots](https://arxiv.org/abs/1901.08652) - Jemin Hwangbo, Joonho Lee, Alexey Dosovitskiy, Dario Bellicoso. 2019-01-24. Shows that reinforcement learning can produce agile ANYmal locomotion skills that transfer from simulation. Related stacks: [rsl_rl](https://github.com/leggedrobotics/rsl_rl).
- [Learning to Walk in Minutes Using Massively Parallel Deep Reinforcement Learning](https://arxiv.org/abs/2109.11978) - Nikita Rudin, David Hoeller, Philipp Reist, Marco Hutter. 2021-09-24. Introduces the massively parallel legged_gym training setup that made minutes-scale locomotion learning practical. Related stacks: [legged_gym](https://github.com/leggedrobotics/legged_gym), [rsl_rl](https://github.com/leggedrobotics/rsl_rl), [NVIDIA Isaac Lab](https://github.com/isaac-sim/IsaacLab).
- [Diffusion Policy: Visuomotor Policy Learning via Action Diffusion](https://arxiv.org/abs/2303.04137) - Cheng Chi, Zhenjia Xu, Siyuan Feng, Eric Cousineau. 2023-03-07. Shows visuomotor policies learned by diffusing action sequences, a common baseline for robot imitation. Related stacks: [Diffusion Policy](https://github.com/real-stanford/diffusion_policy).
- [Learning Fine-Grained Bimanual Manipulation with Low-Cost Hardware](https://arxiv.org/abs/2304.13705) - Tony Z. Zhao, Vikash Kumar, Sergey Levine, Chelsea Finn. 2023-04-23. Introduces ACT and a low-cost bimanual hardware setup for fine-grained manipulation from demonstrations. Related stacks: [ACT](https://github.com/tonyzhaozh/act), [ALOHA](https://github.com/tonyzhaozh/aloha), [SO-ARM100 (Standard Open Arm 100)](https://github.com/TheRobotStudio/SO-ARM100), [LeRobot](https://github.com/huggingface/lerobot).
- [OpenVLA: An Open-Source Vision-Language-Action Model](https://arxiv.org/abs/2406.09246) - Moo Jin Kim, Karl Pertsch, Siddharth Karamcheti, Ted Xiao. 2024-06-13. Releases an open vision-language-action model that maps camera observations and language to robot actions. Related stacks: [OpenVLA (Vision-Language-Action Model)](https://github.com/openvla/openvla).

## Recent papers

Checked 2026-12-29. Titles and links come from the public arXiv `cs.RO` feed. Abstracts are not copied.

- [WAM Beats VLA on Most Tasks in a Controlled Comparison](https://arxiv.org/abs/2612.41454v1) - Ying Wu, Boxuan Dong, Heshuai Li, Xuanchen Liu. 2026-12-24.
- [Motion World Models for Robot Control](https://arxiv.org/abs/2612.41448v1) - Xiang Li, Yichi Zhang, Kanchana Ranasinghe, Ryan Burgert. 2026-12-24.
- [Seasoned Place: Benchmarking Spatial Understanding for Seasoned Robots](https://arxiv.org/abs/2612.41439v1) - Jonguk Cheon, Jeonghwa Heo, Seokjin Park, Yeonsoo Park. 2026-12-24.
- [RUA-R1: Scaling Reinforcement Learning across Heterogeneous Simulators for Robot-Use Agents](https://arxiv.org/abs/2612.41437v1) - Zhexuan Xu, Yuchen Yan, Zuojun Li, Ke Cheng. 2026-12-24.
- [ProDigi: Towards Generalized Dexterous Manipulation with Agentic Policies](https://arxiv.org/abs/2612.41434v1) - Sooyoung Kim, Nicolas Dickenmann, Sai Haneesh Allu, Daniel Wu. 2026-12-24.
- [GroundedRUA: Local Physical Grounding for Long-Horizon Robot-Use Agents](https://arxiv.org/abs/2612.41331v1) - Yuanshuai Li, Yuping Yan, Yunqi Zhao, Jiaqi Cheng. 2026-12-24.
- [A two-finger harvesting end-effector with belt-driven active surfaces for in-hand reorientation and continuous transfer of fruit: design analysis and laboratory proof of concept](https://arxiv.org/abs/2612.41306v1) - Ashan M. Kariyapperuma, Hussein Gharakhani, Sree Kalyan Patiballa, Dong Chen. 2026-12-24.
- [PPATO: Whole-Body Trajectory Optimization with a Tracking-Policy Prior for Humanoid-Object Interaction](https://arxiv.org/abs/2612.41247v1) - Wenxuan Ma, Jens Beißwenger, Anna Manasyan, Georg Martius. 2026-12-24.
- [YanLing: Contact-Centric Humanoid Skill Learning from Language and Human Demonstrations](https://arxiv.org/abs/2612.41243v1) - Minghua Liu, Bingqing Zhao, Han Yu, Yuchen Huang. 2026-12-24.
- [AWKN-Mark: A Stage-Level Benchmark for Whole-Body Humanoid Loco-Manipulation with Real-to-Sim Validation](https://arxiv.org/abs/2612.41209v1) - Haoyin Fan, Yifan Zhang, Xu Yang, Zilong Huang. 2026-12-24.
- [One-shot contact-rich manipulation via keypoint-anchored retargeting](https://arxiv.org/abs/2612.41192v1) - Xinjian Deng, Jianhua Liu, Haozhe Wang, Huishi Huang. 2026-12-24.
- [When Should Robot-Use Agents Forget?](https://arxiv.org/abs/2612.41181v1) - Yi Zhang, Linseng Zhang, Xiqiao Xiong, Xiang Fan. 2026-12-24.
- [COLD: Correcting Open-Loop Dexterous Trajectories from Reinforcement Learning with LLMs and Human Feedback](https://arxiv.org/abs/2612.41132v1) - Xing Liu, Jun Wan, Haochen Liu, Zhenyu Zou. 2026-12-24.
- [MF-OPD: On-Policy Distillation for Multi-Task Flow VLAs](https://arxiv.org/abs/2612.41128v1) - Yifan Chang, Jiangnan Shao, Xiaofeng Wang, Guosheng Zhao. 2026-12-24.
- [HyViGS-SLAM: Hybrid Gaussian Splatting SLAM with Classical Visual-Inertial Estimation and Geometric Foundation Model](https://arxiv.org/abs/2612.41122v1) - Junxiang Pang, Lipu Zhou. 2026-12-24.
- [AdaFF-SLAM: Dense Monocular SLAM with Adaptive Feed-forward Mapping](https://arxiv.org/abs/2612.41073v1) - Lipu Zhou, Yaoyun Kang, Shengkai Sun, Junxiang Pang. 2026-12-24.
- [PhysBarrier-WM: Division-Free Polytope Control Barriers, Stateless Antithetic Dithering, and Structure-Preserving Online World Models](https://arxiv.org/abs/2612.41052v1) - Lngel Kyo. 2026-12-24.
- [WSP4VLA: Cross-Task Generalization in Weight Space Programming for Vision-Language-Action Models](https://arxiv.org/abs/2612.41035v1) - Hankyeol Kim, Jinwoo Park, Woojun Lee, Jaeik Park. 2026-12-24.
- [$η_0$: On the Emergence of Robot Use Capabilities in Agentic Models](https://arxiv.org/abs/2612.40976v1) - Yifei Zhang, Zezheng Huai, Jinhao Wu, Yitong Chen. 2026-12-24.
- [MoRA-World: A World Robots Can Practice In](https://arxiv.org/abs/2612.40964v1) - Ye Fang, Shuai Yang, Xin Ma, Yixuan Li. 2026-12-24.
- [From Policies to Systems: Characterizing and Optimizing Embodied AI Execution with EmbodiedPerf](https://arxiv.org/abs/2612.40954v1) - Yichong Zhang, Jiayi Qian, Yanxiang Zhu, Zizhuo Wang. 2026-12-24.
- [SplatWorlds: Scaling Visual Environment Diversity with 3D Gaussian Splatting World Model for Generalizable Robot Manipulation](https://arxiv.org/abs/2612.40948v1) - Wenzhi He, Yang Li. 2026-12-24.
- [Applications of world models in autonomous driving](https://arxiv.org/abs/2612.40879v1) - Zhengxian Chen, Pengyi Xiao, Boqi Li, Jiwei Yang. 2026-12-24.
- [Mira-Action: Canonical Visual Action Maps for Robotic World Models](https://arxiv.org/abs/2612.36781) - Zeyuan He, Tianjia Liu, Yang-Tian Sun, Zehuan Huang, Rui Wang, Yan-Pei Cao, Li Jiang, Xiaojuan Qi. 2026-12-22.
- [Act by Drawing: Robot Actions as Pixels for World Action Models](https://arxiv.org/abs/2612.32223) - Runzhong Huang, Jiayi Su, Xiaoqian Cheng, Mi Yan, Shengliang Deng, Xiaoguang Zhao, Zhizheng Zhang, He Wang. 2026-12-19.
- [Graph2Act-VLA: Enhancing Long-Horizon Manipulation with Object-Centric Graph Representations of Stage Goals](https://arxiv.org/abs/2612.28606) - Shuai Shao, Yao Li, Chenxi Li, Yuxuan Xiao, WeiKai Shi, Wuyang Zhang. 2026-12-17.

## Contributors

- [Sai Dinesh Sarisa](https://github.com/Dinesh25s) maintains this list.
- [SARISA Robotics](https://github.com/sarisarobotics) is a contributor. Its own repository stays separate: [sarisarobotics/sarisarobotics](https://github.com/sarisarobotics/sarisarobotics).

## Contribute

Read [CONTRIBUTING.md](CONTRIBUTING.md). Add or correct a record in `data/`, run `npm run validate` and `npm run generate`, then open a pull request with the source URL for each changed fact.

## Maintain

Read [MAINTAINING.md](MAINTAINING.md). `npm run validate` checks the records. `npm run check-links` probes the public URLs. Quiet or archived projects stay marked.

## Support

RoboAtlas stays free. Buy Me a Coffee is the support path for this catalog. The coffee link is published only after the maintainer username is confirmed.

## License

- Scripts and schemas: [MIT](LICENSE)
- Curated catalog: [CC BY-SA 4.0](LICENSE-CONTENT)

Share the catalog with credit to RoboAtlas, mark changes, and keep adaptations under the same license.
