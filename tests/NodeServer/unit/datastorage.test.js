"use strict"
/**
 * @author Jordan Locke
 * @description Automated testing script for persistence of weather data on the NodeJS server
 */

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs').promises;
const os = require('os');
const path = require('path');
const {checkFileExists, readWeatherFile, writeWeatherFile} = require('../../../src/NodeServer/server/utils/weatherStorage');

async function createTempDirectory() {
    return fs.mkdtemp(path.join(os.tmpdir(), 'portable-weather-storage-'));
}

//Data Persistence Tests
test.describe("Data Persistence", ()=>{
    test("UT-SRV-005: Write valid payload data to an existing file", async ()=>{
        //Arrange
        const tempDirectory = await createTempDirectory();
        const weatherFile = path.join(tempDirectory, 'weatherLog.json');
        const existingPayload = {temp: 20.1, humid: 55, press: 1012.4};
        const newPayload = {temp: 25.4, humid: 60, press: 920.5};

        try {
            await writeWeatherFile(weatherFile, [existingPayload]);
            const existingLog = await readWeatherFile(weatherFile);

            //Act
            existingLog.push(newPayload);
            await writeWeatherFile(weatherFile, existingLog);

        //Assert
            const storedLog = await readWeatherFile(weatherFile);
            assert.deepEqual(storedLog, [existingPayload, newPayload]);
        } finally {
            await fs.rm(tempDirectory, {recursive: true, force: true});
        }
    });

    test("UT-SRV-006: Write valid payload data to a file that does not yet exist", async ()=>{
        //Arrange
        const tempDirectory = await createTempDirectory();
        const weatherFile = path.join(tempDirectory, 'weatherLog.json');
        const payload = {temp: 25.4, humid: 60, press: 920.5};

        try {
            await checkFileExists(weatherFile);

            //Act
            await writeWeatherFile(weatherFile, [payload]);

        //Assert
            await assert.doesNotReject(fs.access(weatherFile));
            assert.deepEqual(await readWeatherFile(weatherFile), [payload]);
        } finally {
            await fs.rm(tempDirectory, {recursive: true, force: true});
        }
    });

    test("UT-SRV-007: Read latest weather data", async ()=>{
        //Arrange
        const tempDirectory = await createTempDirectory();
        const weatherFile = path.join(tempDirectory, 'weatherLog.json');
        const olderPayload = {temp: 21.2, humid: 58, press: 1010.1};
        const latestPayload = {temp: 25.4, humid: 60, press: 920.5};

        try {
            await writeWeatherFile(weatherFile, [olderPayload, latestPayload]);

            //Act
            const weatherLog = await readWeatherFile(weatherFile);
            const latestWeather = weatherLog[weatherLog.length - 1];

        //Assert
            assert.deepEqual(latestWeather, latestPayload);
        } finally {
            await fs.rm(tempDirectory, {recursive: true, force: true});
        }
    });

    test("UT-SRV-008: Read from non-existent file returns NULL", async ()=>{
        //Arrange
        const tempDirectory = await createTempDirectory();
        const weatherFile = path.join(tempDirectory, 'weatherLog.json');

        try {
            //Act
            const weatherLog = await readWeatherFile(weatherFile);

            //Assert
            assert.equal(weatherLog, null);
            await assert.rejects(fs.access(weatherFile), {code: 'ENOENT'});
        } finally {
            await fs.rm(tempDirectory, {recursive: true, force: true});
        }
    });
});