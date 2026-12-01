"use strict"
/**
 * @author Jordan Locke
 * @description Automated testing script for live weather dashboard updates
 */

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const updateStatsPath = path.resolve(__dirname, '../../../src/NodeServer/public/js/updateStats.js');
const updateStatsSource = fs.readFileSync(updateStatsPath, 'utf8')
    .replace(/export\s+\{\s*updateLiveWeather\s*\};?/, '');

function createStat() {
    let textContent = 'default';
    return {
        get textContent() {
            return textContent;
        },
        set textContent(value) {
            textContent = String(value);
        }
    };
}

//Creates a mock dashboard in which to test HTTP responses and value updates from
//Returns the values of the updated stats, how many times the values were updated, and how many times the values were cleared for testing purposes
function loadDashboard(fetch) {
    const stats = {
        tempStat: createStat(),
        humidStat: createStat(),
        pressStat: createStat()
    };
    const intervals = [];
    const clearedIntervals = [];
    const context = {
        document: {
            getElementById(id) {
                return stats[id];
            }
        },
        fetch,
        console: {
            log() {},
            error() {}
        },
        setInterval(callback, delay) {
            const interval = {callback, delay};
            intervals.push(interval);
            return interval;
        },
        clearInterval(interval) {
            clearedIntervals.push(interval);
        },
        $() {
            return {ready() {}};
        }
    };

    vm.runInNewContext(updateStatsSource, context, {filename: updateStatsPath});

    return {
        updateLiveWeather: context.updateLiveWeather,
        stats,
        intervals,
        clearedIntervals
    };
}

test.describe("Front-End Live Weather", ()=>{
    test("UT-FE-001: Recieve valid HTTP response containing measurements", async ()=>{
        //Arrange
        const payload = {temp: 25.4, humid: 60, press: 920.5};
        const dashboard = loadDashboard(async () => ({
            ok: true,
            json: async () => payload
        }));

        //Act
        await dashboard.updateLiveWeather();

        //Assert
        assert.equal(dashboard.stats.tempStat.textContent, '25.4');
        assert.equal(dashboard.stats.humidStat.textContent, '60');
        assert.equal(dashboard.stats.pressStat.textContent, '920.5');
    });

    test("UT-FE-002: Display offline values for an unsuccessful HTTP response", async ()=>{
        //Arrange
        const dashboard = loadDashboard(async () => ({
            ok: false,
            status: 503
        }));

        //Act
        await dashboard.updateLiveWeather();

        //Assert
        assert.equal(dashboard.stats.tempStat.textContent, 'Offline');
        assert.equal(dashboard.stats.humidStat.textContent, 'Offline');
        assert.equal(dashboard.stats.pressStat.textContent, 'Offline');
    });

    test("UT-FE-003: Replace previous measurements with updated weather data", async ()=>{
        //Arrange
        const payloads = [
            {temp: 20.1, humid: 55, press: 1012.4},
            {temp: 25.4, humid: 60, press: 920.5}
        ];
        let responseIndex = 0;
        const dashboard = loadDashboard(async () => ({
            ok: true,
            json: async () => payloads[responseIndex++]
        }));

        //Act
        await dashboard.updateLiveWeather();
        await dashboard.updateLiveWeather();

        //Assert
        assert.equal(dashboard.stats.tempStat.textContent, '25.4');
        assert.equal(dashboard.stats.humidStat.textContent, '60');
        assert.equal(dashboard.stats.pressStat.textContent, '920.5');
        assert.equal(dashboard.clearedIntervals.length, 1);
        assert.equal(dashboard.intervals.length, 2);
    });
});