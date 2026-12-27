"use strict"
/**
 * @author Jordan Locke
 * @description Automated testing script for validation of weather data on the NodeJS server
 */

const test = require('node:test');
const assert = require('node:assert/strict');
const validatePayload = require('../../../src/NodeServer/server/utils/weatherValidation').validatePayload;

//Data Validation Tests
test.describe("Data Validation", ()=>{
    test("UT-SRV-001: Submit valid weather payload", ()=>{

        //Arrange
        const payload = {
            temp: 25.4,
            humid: 60,
            press: 920.5
        };

        //Act
        const result = validatePayload(payload);

        //Assert
        assert.equal(result, true);
    });

    test("UT-SRV-002: Submit missing information", ()=>{

        //Arrange
        const payload = {
            humid: 60,
            temp: 25.4
        };

        //Act
        const result = validatePayload(payload);

        //Assert
        assert.equal(result, false);
    });

    test("UT-SRV-003: Submit malformed payload", ()=>{

        //Arrange
        const payload = {
            humid: 60,
            temp: 25.4,
            press: "executing bad virus..."
        };

        //Act
        const result = validatePayload(payload);

        //Assert
        assert.equal(result, false);
    });

    test("UT-SRV-004: Submit invalid measurements", ()=>{

        //Arrange
        const payload = {
            temp: Infinity,
            humid: -69,
            press: NaN
        };

        //Act
        const result = validatePayload(payload);

        //Assert
        assert.equal(result, false);
    });
});
