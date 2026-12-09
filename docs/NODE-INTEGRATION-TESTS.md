# Node Server - Integration Testing

## Overview
This document outlines the integration testing procedure for the NodeJS server component of the Portable Weather Station.

The documented tests focus on the interaction of several components to achieve a desired outcome

## Assumptions & Definitions
- The valid structure of one weather log entry is the following format: {"temp": xx, "humid": xx, "press": xx}
- The following are the minimum and maximum values for each measurement. These values are based on the physical limitations of the sensors currently used:
    - temp: [0, 50],
    - humid: [0, 100],
    - press: [300, 1100]
- Invalid measurements are defined as values outside of the specified operating ranges, negative values, NaN values, or infinite values.
- Dashboard values are set to 'offline' when the weather station has not submitted any valid data to be stored, or the client has been disconnected from the server.

## Test Cases
| Test ID | Components | Test Desc. | Expected Result | Test Script |
|---|---|---|---|---|
| INT-FEDP-001 | Front-End & Data Persistence | Client requests latest data, log file exists on server | Dashboard updates with latest readings | clientrequest.test.js |
| INT-FEDP-002 | Front-End & Data Persistence | Client requests new data but no new logs available  | Dashboard does not update | clientrequest.test.js |
| INT-FEDP-003 | Front-End & Data Persistence | Client requests data when no data exists on server | Dashboard values changed to 'offline' | clientrequest.test.js |
| INT-FEDP-004 | Front-End & Data Persistence | Client attempts to manipulate query parameters in GET request | Server ignored unauthorised parameters, returns only latest available sensor readings | clientrequest.test.js |
| INT-DVDP-001| Data Validation & Data Persistence | Submit a complete & valid payload | Data is validated and stored in log file | stationrequest.test.js |
| INT-DVDP-002 | Data Validation & Data Persistence | Submit a payload with missing information | Payload is rejected & not stored | stationrequest.test.js |
| INT-DVDP-003 | Data Validation & Data Persistence | Submit a malformed payload | Payload is rejected & not stored | stationrequest.test.js |
| INT-DVDP-004 | Data Validation & Data Persistence | Submit a payload with invalid measurements | Payload is rejected & not stored | stationrequest.test.js |
| INT-DVDPFE-001 | Data Validation, Data Persistence, Front-End | Submit payload at same time as client requests data | Client request returns a consistent & complete reading without corruption or partial data | stationtoclient.test.js |
