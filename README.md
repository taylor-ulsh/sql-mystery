# SQL Mystery
> a detective game where the clues live in a database and SQL is your only tool  
> work in progress at [ulsh.dk/sql-mystery](https://ulsh.dk/sql-mystery/)

## Introduction

I like turning questions into queries, so I'm building a mystery you solve with SQL. There will be a case to crack and a database full of clues, and you'll find out what happened by querying it, one SELECT at a time.

## How it works

* type SQL in the query box and press `Run`, or `Clear` to start over
* the queries run right in your browser on a real SQLite database, using [sql.js](https://github.com/sql-js/sql.js), so nothing is sent to a server
* results come back as a table, and statements that create or change tables report what they did
* plain HTML, CSS and JavaScript, with no framework

## Status

In progress. The query page works, but the case itself isn't written yet. It's one of the projects on my website, [ulsh.dk](https://ulsh.dk/projects/).
