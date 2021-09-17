Feature: Etherscan registration form
     User fills the form to register a new account

Scenario Outline: As someone who wants to sign up
    Given I visit the registration page of etherscan
    When I fill input Username with value "<username>"
    * I fill input Email Address  with value "<email>"
    * I fill input Password  with value "<password>"
    * I fill input Confirm Password with value "<confpassword>"
    * I agree to the terms and conditions
    * I agree to receive the Etherscan newsletter and understand that I can unsubscribe at any time
    Then I expect the form validation to be "<result>"

    Examples:

       | username                                                                                 | email                     |password       | confpassword  | result  |
       | selsabil                                                                                 | selsabil.projob@gmail.com | Password1234! | Password1234! | valid   | 
       | selsabil0                                                                                | selsabil7@gmail.com       | Password7777? |               | invalid |
       | selsabil5                                                                                | selsabil6@gmail.com       |               | Password6666? | invalid |
       | selsabil4                                                                                |                           | Password5555? | Password5555? | invalid |
       |                                                                                          | selsabil5@gmail.com       | Password4444? | Password4444? | invalid |
       | selsabil3                                                                                | selsabil4@gmail.com       | Pas           | Pas           | invalid |
       | selsabil2                                                                                | selsabil3@gmail.com       | Password1111? | Password2222? | invalid |
       | selsabil1                                                                                | selsabilgmail.com         | Password3333? | Password3333? | invalid |
       | selsabil!                                                                                | selsabil2@gmail.com       | Password1111? | Password1111? | invalid |
       | SelsabilSelsabilSelsabilSelsabilSelsabilSelsabilSelsabilSelsabilSelsabilSelsabilSelsabil | selsabil1@gmail.com       | Password2222? | Password2222? | valid   |
       | sels                                                                                     | selsabil@gmail.com        | Password0000? | Password0000? | invalid |