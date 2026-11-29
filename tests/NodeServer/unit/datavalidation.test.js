"use strict"
/**
 * @author Jordan Locke
 * @description Automated testing script for validation of weather data on the NodeJS server
 */

const test = require('node:test');
const assert = require('node:assert/strict');
import { handleWeatherPost } from '../../../src/NodeServer/server/handlers/weatherRoute';

//Data Validation Tests
test.describe("Data Validation", ()=>{
    test("UT-SRV-001: Submit valid weather payload", ()=>{

        //Arrange

        //Act

        //Assert
    });

    test("UT-SRV-002: Submit missing information", ()=>{

        //Arrange

        //Act

        //Assert
    });

    test("UT-SRV-003: Submit malformed payload", ()=>{

        //Arrange

        //Act

        //Assert
    });

    test("UT-SRV-004: Submit invalid measurements", ()=>{

        //Arrange

        //Act

        //Assert
    });
});
