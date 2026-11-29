# Testing Strategy

## Node Server
The node server testing procedure is to be conducted automatically using GitHub Actions and ```node:test``` module.
Each commit and push to repository will trigger GitHub Actions to run each unit test script and each integration test script once, generating a test report upon completion. 
Tests can be run automatically or manually using a module's respective script, locate the ```module_name.test.js``` file for the script that is to be tested manually and run to manually check.

## Weather Station
Non-Arduino specific unit & integration tests will be tested using simulated sensors and values. Future iterations will introduce HAL architecutre to the weather station code to assist in keeping the weather station system modular and ready for automated testing even without a physical Arduino present. GitHub Actions will also be responsible for automatically unit & integration testing the weather station, with the ability to manually test using simulated data & mock components.
