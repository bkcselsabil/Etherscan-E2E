# Etherscan-E2E

# a) Please check "Etherscan-Registration-form.feature" file for scenarios definition

# E2E Test report preview

## Running locally

<img width="808" alt="Screenshot 2021-09-19 at 20 24 15" src="https://user-images.githubusercontent.com/90571740/133939828-c2ff4cd0-b2e3-4e18-91fd-69d84eaea329.png">

## Publishing the report to Cucumber

<img width="1404" alt="Screenshot 2021-09-19 at 21 07 09" src="https://user-images.githubusercontent.com/90571740/133939832-09c433af-b722-44ba-8bfd-8e3afea20b3f.png">


<img width="999" alt="Screenshot 2021-09-19 at 21 08 11" src="https://user-images.githubusercontent.com/90571740/133939850-38bb2711-216b-4f4a-b2e9-410f103e4a17.png">



## b) Tools

### Cucumber 

Cucumber as behavior-driven development (BDD) tool framework allows test cases to be written in a natural and plain language called "Gherkin" that anyone, technical or not, can read, write, and understand to describe the software's expected behaviour for a specific scenario, making it perfect for end-user acceptance testing.

### Selenium 

Selenium automates browsers. It is a highly popular testing framework and set of tools for testing web-based applications which is preferred by technical teams to be used for automated UI testing.


### Jenkins Job/ Webhook (Enable Automatic testing)

We could take this further by enabling webhooks and integrate them to a Jenkins job, so that whenever a Developer pushes a new code we can run our E2E test before deploying to master.

When the test passes then deployment is allowed, when the test fail then deployment is blocked.

## c) Running the actual tests

Installing yarn or just use the default npm


Installing DEV packages 

```shell
yarn 
```

Or

```shell
npm i

```

## Build


```shell
yarn test
```
