const assert = require('assert');
const { Given, When, Then } = require('@cucumber/cucumber');
const { Builder, By, Key } = require('selenium-webdriver');
require("chromedriver");

const oneSec = 1000

const driver = new Builder().forBrowser('chrome').build();

Given('I visit the registration page of etherscan', { timeout: 60 * oneSec }, async function () {
    await driver.get('https://etherscan.io/register');
});

When('I fill input Username with value {string}', { timeout: 60 * oneSec }, async function (usernameValue) {
    const element = await driver.findElement(By.id('ContentPlaceHolder1_txtUserName'));
    element.sendKeys(usernameValue, Key.RETURN);
});

When('I fill input Email Address  with value {string}', { timeout: 60 * oneSec }, async function (emailValue) {
    const element = await driver.findElement(By.id('ContentPlaceHolder1_txtEmail'));
    element.sendKeys(emailValue, Key.RETURN);
});

When('I fill input Password  with value {string}', { timeout: 60 * oneSec }, async function (passwordValue) {
    const element = await driver.findElement(By.id('ContentPlaceHolder1_txtPassword'));
    element.sendKeys(passwordValue, Key.RETURN);
});

When('I fill input Confirm Password with value {string}', { timeout: 60 * oneSec }, async function (confPasswordValue) {
    const element = await driver.findElement(By.id('ContentPlaceHolder1_txtPassword2'));
    element.sendKeys(confPasswordValue, Key.RETURN);
});

When('I agree to the terms and conditions', { timeout: 60 * oneSec }, async function () {
    const element = await driver.findElement(By.xpath('//*[@for="ContentPlaceHolder1_MyCheckBox"]'));
    const {x, y}  = await element.getRect();
    const actions = driver.actions({ async: true });
    await actions.move({ x: Math.round(x), y: Math.round(y) }).click().perform();
});

When('I agree to receive the Etherscan newsletter and understand that I can unsubscribe at any time', { timeout: 60 * oneSec }, async function () {
   const element = await driver.findElement(By.xpath('//*[@for="ContentPlaceHolder1_SubscribeNewsletter"]'));
   const {x, y} = await element.getRect();
   const actions = driver.actions({ async: true });
   await actions.move({ x: Math.round(x), y: Math.round(y) }).click().perform();
});

Then('I expect the form validation to be {string}', { timeout: 60 * oneSec }, async function (result) {
    const toBoolean = (str) => str === 'true'
    const usernameIsNotValid = toBoolean(await driver.findElement(By.xpath('//*[@id="ContentPlaceHolder1_txtUserName"]')).getAttribute('aria-invalid'))
    const emailIsNotValid = toBoolean(await driver.findElement(By.xpath('//*[@id="ContentPlaceHolder1_txtEmail"]')).getAttribute('aria-invalid'))
    const passwordIsNotValid = toBoolean(await driver.findElement(By.xpath('//*[@id="ContentPlaceHolder1_txtPassword"]')).getAttribute('aria-invalid'))
    const passwordConfIsNotValid = toBoolean(await driver.findElement(By.xpath('//*[@id="ContentPlaceHolder1_txtPassword2"]')).getAttribute('aria-invalid'))
    const actualResult = (usernameIsNotValid || emailIsNotValid || passwordIsNotValid || passwordConfIsNotValid) ? 'invalid' : 'valid'
    assert.strictEqual(actualResult, result);
});


/*
We could also add another scenario for an actual acccount creation (to click on the Captcha and create account button), however we do not want to spam the etherscan.com website with hundred of fake accounts :)
and we can NOT clean them out after the test..
*/