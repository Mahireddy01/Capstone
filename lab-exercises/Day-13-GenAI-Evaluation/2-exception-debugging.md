# Exercise 2: Explaining a Spring Boot exception (with an AI assistant)

## Exception seen in this project
    Unable to determine Dialect without JDBC metadata
    Access denied for user 'root'@'localhost'

## Explanation
Hibernate asks the database which SQL dialect to use. The login failed, so it
got no answer. The dialect message is a result; "Access denied" is the cause.

## Debugging steps
1. Read the earliest WARN or the last "Caused by" line.
2. Test the login with: mysql -u root -p
3. Check that DB_PASSWORD is set in the same terminal that runs the app.
4. Restart the application.

## Result
Setting the correct password in the terminal fixed it.
