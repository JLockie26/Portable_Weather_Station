"use strict"
/**
 * @author Jordan Locke
 * @description Tests the interaction & integration between the Front-End Dashboard & Data Persistence/Storage
 */

const test = require('node:test');
const assert = require('node:assert/strict');
const http = require("node:http");
const createApp = require('../../../src/NodeServer/index.js').createApp;


test.describe("Front End Dashboard and Data Persistence Integration", () =>{

    test("PLACEHOLDER INTEGRATION TEST: unknown route responds with 404", async (t) => {
        const server = createApp();
        await new Promise((resolve) => server.listen(0, resolve));
        t.after(() => new Promise((resolve, reject) => {
           server.close((error) => error ? reject(error) : resolve());
        }));

        const { statusCode } = await new Promise((resolve, reject) => {
            http.get(
                `http://127.0.0.1:${server.address().port}/unknown`,
                (response) => {
                    response.resume();
                    response.on('end', () => resolve(response));
                }
            ).on("error", reject);
        });

        assert.equal(statusCode, 404);
    });
    /*
    test("INT-FEDP-001 - Dashboard updates upon client request and existing server data", async() =>{

        //Arrange

        //Act

        //Assert

    });

    test("INT-FEDP-002 - No dashboard updates if no new data is available", async() =>{

        //Arrange

        //Act

        //Assert
    });

    test("INT-FEDP-003 - Dashboard to display 'offline' when no log file exists", async() =>{

        //Arrange

        //Act

        //Assert
    });

    test("INT-FEDP-004 - Standard response to client if query parameters are manipulated", async() =>{

        //Arrange

        //Act

        //Assert
    });
    */
    
});