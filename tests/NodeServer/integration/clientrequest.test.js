"use strict"
/**
 * @author Jordan Locke
 * @description Tests the interaction & integration between the Front-End Dashboard & Data Persistence/Storage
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

test.describe("Front End Dashboard and Data Persistence Integration", () =>{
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
   
    test("INT-FEDP-001 - Dashboard updates upon client request and existing server data", async(t) =>{

        //Arrange
        let data = [{temp: 19.8, humid: 53, press: 1011.7}];
        const mockLog = {temp: 20.1, humid: 55, press: 1012.4};
        
        data.push(mockLog);
        await fs.writeFile(testConfig.weatherLogPath, JSON.stringify(data), "utf8");
       
        const server = createApp(testConfig);
        await new Promise((resolve) => server.listen(0, resolve));
        t.after(() => new Promise((resolve, reject) => {
           server.close((error) => error ? reject(error) : resolve());
        }));

        //Act
        const response = await new Promise((resolve, reject) => {
            http.get(`http://127.0.0.1:${server.address().port}/handleLiveWeather`, (res) => {
                let rawData = '';
                res.setEncoding('utf8');

                res.on('data', (chunk) => {
                    rawData += chunk;
                });

                res.on('end', () => {
                    resolve({
                        statusCode: res.statusCode,
                        headers: res.headers,
                        body: rawData
                    });
                });
            }).on('error', (err) => {
                reject(err);
            });
        });

        const dashboardData = JSON.parse(response.body);

        //Assert - Asserting that response was a success, that the content type was JSON, & the values match the latest (only) log in file
        assert.equal(response.statusCode, 200);
        assert.match(response.headers['content-type'], /application\/json/);
        assert.equal(dashboardData.temp, mockLog.temp);
        assert.equal(dashboardData.humid, mockLog.humid);
        assert.equal(dashboardData.press, mockLog.press);
    });
         
   
    
    test("INT-FEDP-002 - No dashboard updates if no new data is available", async(t) =>{

        //Arrange
        let data = [{temp: 19.8, humid: 53, press: 1011.7}];
        await fs.writeFile(testConfig.weatherLogPath, JSON.stringify(data), "utf8");

        const server = createApp(testConfig);
        await new Promise((resolve) => server.listen(0, resolve));
        t.after(() => new Promise((resolve, reject) => {
           server.close((error) => error ? reject(error) : resolve());
        }));
       
        //Act
        //Send initial requests
        const initialResponse = await new Promise((resolve, reject) => {
            http.get(`http://127.0.0.1:${server.address().port}/handleLiveWeather`, (res) => {
                let rawData = '';
                res.setEncoding('utf8');

                res.on('data', (chunk) => {
                    rawData += chunk;
                });

                res.on('end', () => {
                    resolve({
                        statusCode: res.statusCode,
                        headers: res.headers,
                        body: rawData
                    });
                });
            }).on('error', (err) => {
                reject(err);
            });
        });

        const initialDashboardData = JSON.parse(initialResponse.body);

        //Send second request, response data should be unchanged
        const secondResponse = await new Promise((resolve, reject) => {
            http.get(`http://127.0.0.1:${server.address().port}/handleLiveWeather`, (res) => {
                let rawData = '';
                res.setEncoding('utf8');

                res.on('data', (chunk) => {
                    rawData += chunk;
                });

                res.on('end', () => {
                    resolve({
                        statusCode: res.statusCode,
                        headers: res.headers,
                        body: rawData
                    });
                });
            }).on('error', (err) => {
                reject(err);
            });
        });
        
        const currentDashboardData = JSON.parse(secondResponse.body);

        //Assert
        assert.equal(initialResponse.statusCode, 200);
        assert.equal(secondResponse.statusCode, 200);

        assert.match(initialResponse.headers['content-type'], /application\/json/);
        assert.match(secondResponse.headers['content-type'], /application\/json/);

        assert.equal(currentDashboardData.temp, initialDashboardData.temp);
        assert.equal(currentDashboardData.humid, initialDashboardData.humid);
        assert.equal(currentDashboardData.press, initialDashboardData.press);
    });
    
    test("INT-FEDP-003 - Dashboard recieves empty object when no log data exists", async(t) =>{

        //Arrange
        //Empty log file exists, no data is added to it
        const server = createApp(testConfig);
        await new Promise((resolve) => server.listen(0, resolve));
        t.after(() => new Promise((resolve, reject) => {
           server.close((error) => error ? reject(error) : resolve());
        }));

        //Act
        const response = await new Promise((resolve, reject) => {
            http.get(`http://127.0.0.1:${server.address().port}/handleLiveWeather`, (res) => {
                let rawData = '';
                res.setEncoding('utf8');

                res.on('data', (chunk) => {
                    rawData += chunk;
                });

                res.on('end', () => {
                    resolve({
                        statusCode: res.statusCode,
                        headers: res.headers,
                        body: rawData
                    });
                });
            }).on('error', (err) => {
                reject(err);
            });
        });

        const dashboardData = JSON.parse(response.body);

        //Assert
        assert.equal(response.statusCode, 200);
        assert.match(response.headers['content-type'], /application\/json/);
        assert.equal(dashboardData.temp, undefined);
        assert.equal(dashboardData.humid, undefined);
        assert.equal(dashboardData.press, undefined);



    });
    
});