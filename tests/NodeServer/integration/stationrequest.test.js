"use strict"
/**
 * @author Jordan Locke
 * @description Tests the interaction & integration between a Mock Weather Station Payload & Data Persistence/Storage
 */

const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const path = require('path');
const os = require('os');
const fs = require('fs').promises;
const createApp = require('../../../src/NodeServer/index.js').createApp;

async function createTempDirectory() {
    return fs.mkdtemp(path.join(os.tmpdir(), 'portable-weather-storage-'));
}

/**
 * While similar to the data storage unit tests, these integration tests demonstrate an end-to-end passthrough from client-side to server storage.
 */
test.describe("Data Validation (Weather Station Request) and Data Persistence Integration", () => {
    let testConfig;
    let tempDirectory;

    test.beforeEach(async() => {
        tempDirectory = await createTempDirectory();

        testConfig = {
            weatherLogPath: path.join(tempDirectory, "testLog.json")
        };

    });

    test.afterEach(async() => {
        if(tempDirectory){
            await fs.rm(tempDirectory, {recursive: true, force: true});
        }
        tempDirectory = undefined;
    });

    test("INT-DVDP-001 - Validation & storage of complete & valid payload", async(t) => {
        //Arrange
        const validPayload = {temp: 33.4, humid: 55, press: 1011.9};

        const server = createApp(testConfig);
        await new Promise((resolve) => server.listen(0, resolve));
        t.after(() => new Promise((resolve, reject) => {
           server.close((error) => error ? reject(error) : resolve());
        }));

        //Act
        const response = await fetch(`http://127.0.0.1:${server.address().port}/handleArduinoPost`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(validPayload)
        });

        const weatherLogData = await fs.readFile(testConfig.weatherLogPath, 'utf-8');
        if(!weatherLogData.trim())
            weatherLogData = [];

        const weatherLogJSON = JSON.parse(weatherLogData);
        const currentLog = weatherLogJSON.length > 0 ? weatherLogJSON[weatherLogJSON.length - 1] : [];


        //Assert
        assert.equal(response.status, 200);
        assert.equal(currentLog.temp, validPayload.temp);
        assert.equal(currentLog.humid, validPayload.humid);
        assert.equal(currentLog.press, validPayload.press);

    });

    test("INT-DVDP-002 - Rejection of payload with missing values", async(t) => {
        //Arrange
        //First request will post valid data and create the file, second request will attempt to post data with missing values
        const prevPayload = {temp: 33.4, humid: 55, press: 1011.9};
        const invalidPayload = {temp: 33.4, humid: 55};

        const server = createApp(testConfig);
        await new Promise((resolve) => server.listen(0, resolve));
        t.after(() => new Promise((resolve, reject) => {
           server.close((error) => error ? reject(error) : resolve());
        }));

        //Act
        await fetch(`http://127.0.0.1:${server.address().port}/handleArduinoPost`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(prevPayload)
        });

        const secondResponse = await fetch(`http://127.0.0.1:${server.address().port}/handleArduinoPost`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(invalidPayload)
        });

        const weatherLogData = await fs.readFile(testConfig.weatherLogPath, 'utf-8');
        if(!weatherLogData.trim())
            weatherLogData = [];

        const weatherLogJSON = JSON.parse(weatherLogData);
        const currentLog = weatherLogJSON.length > 0 ? weatherLogJSON[weatherLogJSON.length - 1] : [];

        //Assert
        assert.equal(secondResponse.status, 400);
        assert.equal(currentLog.temp, prevPayload.temp);
        assert.equal(currentLog.humid, prevPayload.humid);
        assert.equal(currentLog.press, prevPayload.press);
    });

    test("INT-DVDP-003 - Rejection of malformed payload", async(t) => {
        //Arrange
        const prevPayload = {temp: 27.2, humid: 30, press: 1009.1};
        const invalidPayload = {temp: 27.9, humid:  34, press: [1001.5, 980.4] }; //Incorrect press data type

        const server = createApp(testConfig);
        await new Promise((resolve) => server.listen(0, resolve));
        t.after(() => new Promise((resolve, reject) => {
           server.close((error) => error ? reject(error) : resolve());
        }));

        //Act
        await fetch(`http://127.0.0.1:${server.address().port}/handleArduinoPost`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(prevPayload)
        });

        const secondResponse = await fetch(`http://127.0.0.1:${server.address().port}/handleArduinoPost`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(invalidPayload)
        });

        const weatherLogData = await fs.readFile(testConfig.weatherLogPath, 'utf-8');
        if(!weatherLogData.trim())
            weatherLogData = [];

        const weatherLogJSON = JSON.parse(weatherLogData);
        const currentLog = weatherLogJSON.length > 0 ? weatherLogJSON[weatherLogJSON.length - 1] : [];

        //Assert
        assert.equal(secondResponse.status, 400);
        assert.equal(currentLog.temp, prevPayload.temp);
        assert.equal(currentLog.humid, prevPayload.humid);
        assert.equal(currentLog.press, prevPayload.press);
    });

    test("INT-DVDP-004 - Rejection of payload with invalid measurements", async(t) => {
        //Arrange
        const prevPayload = {temp: 21.0, humid: 69, press: 909.6};
        const invalidPayload = {temp: -21.2, humid: 110, press: 1202.1}; //Incorrect press data type

        const server = createApp(testConfig);
        await new Promise((resolve) => server.listen(0, resolve));
        t.after(() => new Promise((resolve, reject) => {
           server.close((error) => error ? reject(error) : resolve());
        }));

        //Act
        await fetch(`http://127.0.0.1:${server.address().port}/handleArduinoPost`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(prevPayload)
        });

        const secondResponse = await fetch(`http://127.0.0.1:${server.address().port}/handleArduinoPost`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(invalidPayload)
        });

        const weatherLogData = await fs.readFile(testConfig.weatherLogPath, 'utf-8');
        if(!weatherLogData.trim())
            weatherLogData = [];

        const weatherLogJSON = JSON.parse(weatherLogData);
        const currentLog = weatherLogJSON.length > 0 ? weatherLogJSON[weatherLogJSON.length - 1] : [];

        //Assert
        assert.equal(secondResponse.status, 400);
        assert.equal(currentLog.temp, prevPayload.temp);
        assert.equal(currentLog.humid, prevPayload.humid);
        assert.equal(currentLog.press, prevPayload.press);
    });
});