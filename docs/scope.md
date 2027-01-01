# Portable Weather Station Scope

## Overview
This project has been created to measure, display, and analyze basic weather outside of a household. The primary aim is create a system that serves a practical use for the local household while taking the opportunity to learn and apply foundational programming skills, system design, embedded systems, and full-stack development.

## Key Features

### Arduino Based Weather Station
- Record multiple types of measurements at a given interval
- Transmit data to a web server for processing and storage
- Graceful failure & recovery using local storage and batch transmissions
- Use of graphical display for troubleshooting and state monitoring 
- Hardware Abstraction Layer to allow sensors to be swapped out for other components

### Node JS Server
- Provide a Single Page Application for user interaction
- Handle incoming requests from clients and respond appropriately
- Establish security measures such as rate limiting and data validation
- Store recorded logs in a manner that allows fast retrieval of grouped measurements
- Sort data per request and perform necessary calculations for conversions

### Front-End SPA
- Display live/latest metrics from weather station. (Event-based updates vs continuous polling)
- Allow user to submit requests to view recorded data given a specific valid time period
- Transform recieved data into visual format, table, graph, or both