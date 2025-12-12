const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');
const http = require('http');
const config = require('../config');

const { interval } = require('rxjs');
const { filter, first, mergeMap } = require('rxjs/operators');

const fetchResponse = () => {
    return new Promise((res, rej) => {
        try {
            const req = http.request(`http://localhost:${config.dev.port}/#/`, response => res(response.statusCode));
            req.on('error', err => rej(err));
            req.end();
        } catch (err) {
            rej(err);
        }
    });
};

const waitForServerReachable = () => {
    return interval(1000).pipe(
        mergeMap(async () => {
            try {
                const statusCode = await fetchResponse();
                if (statusCode === 200) return true;
            } catch (err) {}
            return false;
        }),
        filter(ok => !!ok)
    );
};

const convert = async () => {
    await waitForServerReachable()
        .pipe(first())
        .toPromise();

    console.log('Connected to server ...');
    console.log('Exporting cool-rtl2.pdf ...');
    try {
        const fullDirectoryPath = path.join(__dirname, '../pdf/');

        const browser = await puppeteer.launch({
            args: ['--no-sandbox']
        });
        const page = await browser.newPage();
        await page.goto(`http://localhost:${config.dev.port}/#/resume/cool-rtl2`, {
            waitUntil: 'networkidle2'
        });

        if (!fs.existsSync(fullDirectoryPath)) {
            fs.mkdirSync(fullDirectoryPath);
        }

        await page.pdf({
            path: fullDirectoryPath + 'cool-rtl2.pdf',
            format: 'A4'
        });
        await browser.close();

        console.log('Successfully exported cool-rtl2.pdf');
    } catch (err) {
        throw new Error(err);
    }
};

convert();
