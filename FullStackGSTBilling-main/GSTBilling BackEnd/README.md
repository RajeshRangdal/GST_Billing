## APP RUN CONFIGURATION

### For Email configuration

1. Add environment variable as

- key `EMAIL_USER` and value as your gmail
- key `EMAIL_PASSWORD` and values as gmail password generated from email

### If you are using `MySql` DB

1. Add VM options as `-Dspring.profiles.active=my`

### If you are using  `PostgresSQL`  DB

1. Add VM options as `-Dspring.profiles.active=pg`
2. Add environment variable as key `DB_PASS` & value as your DB password