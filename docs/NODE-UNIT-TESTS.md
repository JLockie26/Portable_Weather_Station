# Node Server - Unit Testing

## Overview
This document outlines the unit testing procedure for the NodeJS server component of the Portable Weather Station.

The documented tests focus on verifying individual functions and modules independently of external dependencies.

## Assumptions & Definitions
- The valid structure of one weather log entry is the following format: {"temp": xx, "humid": xx, "press": xx}
- The following are the minimum and maximum values for each measurement. These values are based on the physical limitations of the sensors currently used:
    - temp: [0, 50],
    - humid: [0, 100],
    - press: [300, 1100]
- Invalid measurements are defined as values outside of the specified operating ranges, negative values, NaN values, or infinite values.
- Dashboard values are set to 'offline' when the weather station has not submitted any valid data to be stored, or the client has been disconnected from the server.

## Test Cases
| Test ID | Component | Test Desc. | Expected Result | Test Script |
|---|---|---|---|---|
| UT-SRV-001 | Data Validation | Submit a complete & valid weather payload | Payload is accepted | datavalidation.test.js |
| UT-SRV-002 | Data Validation | Submit a payload with missing information | Payload is rejected | datavalidation.test.js |
| UT-SRV-003 | Data Validation | Submit a malformed payload | Payload is rejected | datavalidation.test.js |
| UT-SRV-004 | Data Validation | Submit a payload with invalid measurements | Payload is rejected | datavalidation.test.js |
| UT-SRV-005 | Data Persistence | Write valid payload data to an existing file | Log is appended to end of file | datastorage.test.js |
| UT-SRV-006 | Data Persistence | Write valid payload data to a file that does not yet exist | File is created and log is appended | datastorage.test.js |
| UT-SRV-007 | Data Persistence | Read latest weather data | Latest weather log is retrieved | datastorage.test.js |
| UT-SRV-008 | Data Persistence | Read from non-existent file | Throw ENOENT, return NULL json object | datastorage.test.js |
| UT-FE-001 | Front-End | Recieve valid HTTP response containing weather measurements | Corresponding dashboard values update to reflect HTTP response | frontend.test.js |
| UT-FE-002 | Front-End | Recieve incomplete or invalid HTTP response | Invalid values not displayed, fallback to offline values | frontend.test.js |
| UT-FE-003 | Front-End | Recieve updated weather measurements | Previously displayed values are replaced | frontend.test.js |
