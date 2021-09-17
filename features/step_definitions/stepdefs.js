const assert = require('assert');
const { Given, When, Then } = require('@cucumber/cucumber');
const { Builder, By, Key } = require('selenium-webdriver');
require("chromedriver");


const driver = new Builder().forBrowser('chrome').build();


Given('I visit the registration page of etherscan', { timeout: 60 * 1000 }, async function () {
    await driver.get('https://etherscan.io/register');
});

When('I fill input Username with value {string}', { timeout: 60 * 1000 }, async function (usernameValue) {

    const element = await driver.findElement(By.id('ContentPlaceHolder1_txtUserName'));
    element.sendKeys(usernameValue, Key.RETURN);

});

When('I fill input Email Address  with value {string}', { timeout: 60 * 1000 }, async function (emailValue) {
    const element = await driver.findElement(By.id('ContentPlaceHolder1_txtEmail'));
    element.sendKeys(emailValue, Key.RETURN);

});

When('I fill input Password  with value {string}', { timeout: 60 * 1000 }, async function (passwordValue) {
    
    const element = await driver.findElement(By.id('ContentPlaceHolder1_txtPassword'));
    element.sendKeys(passwordValue, Key.RETURN);

});

When('I fill input Confirm Password with value {string}', { timeout: 60 * 1000 }, async function (confPasswordValue) {

    const element = await driver.findElement(By.id('ContentPlaceHolder1_txtPassword2'));
    element.sendKeys(confPasswordValue, Key.RETURN);
});

When('I agree to the terms and conditions', { timeout: 60 * 1000 }, async function () {

    const element = await driver.findElement(By.xpath('//*[@id="ContentPlaceHolder1_maindiv"]/div[4]/div/label'));
    let offset = await element.getRect();
    let x = await offset.x;
    let y = await offset.y;
    const actions = driver.actions({ async: true });
    await actions.move({ x: 346, y: 515 }).click().perform();

});

When('I agree to receive the Etherscan newsletter and understand that I can unsubscribe at any time', { timeout: 60 * 1000 }, async function () {

   const element = await driver.findElement(By.xpath('//*[@id="ContentPlaceHolder1_maindiv"]/div[5]/div/label'));
   let offset = await element.getRect();
   let x = await offset.x;
   let y = await offset.y;
   const actions = driver.actions({ async: true });
   await actions.move({ x: 346, y: 536 }).click().perform();
});

Then('I expect the form validation to be {string}', { timeout: 60 * 1000 }, async function (result) {

    const toBoolean = (str) => str === 'true'
    const usernameIsNotValid = toBoolean(await driver.findElement(By.xpath('//*[@id="ContentPlaceHolder1_txtUserName"]')).getAttribute('aria-invalid'))
    const emailIsNotValid = toBoolean(await driver.findElement(By.xpath('//*[@id="ContentPlaceHolder1_txtEmail"]')).getAttribute('aria-invalid'))
    const passwordIsNotValid = toBoolean(await driver.findElement(By.xpath('//*[@id="ContentPlaceHolder1_txtPassword"]')).getAttribute('aria-invalid'))
    const passwordConfIsNotValid = toBoolean(await driver.findElement(By.xpath('//*[@id="ContentPlaceHolder1_txtPassword2"]')).getAttribute('aria-invalid'))
    const actualResult = (usernameIsNotValid || emailIsNotValid || passwordIsNotValid || passwordConfIsNotValid) ? 'invalid' : 'valid'
    assert.strictEqual(actualResult, result);
});