# Task-2-TaskFlow API

The TaskFlow API is a RESTful backend developed in Node.js and Express.js to manage projects and tasks in an application. The API offers functionalities such as create, retrieve, update and delete operations along with input validation, structured JSON responses, and more.

## Features

* Create Projects
* List Projects
* Create Tasks
* Update Task Status
* Delete Tasks
* Input Validation
* RESTful API Design
* Structured JSON Response

## Technologies used

* Node.js
* Express.js
* JavaScript
* Postman

## Directory Structure

## Project Structure

```text
Task-2/
├── controllers/
├── routes/
├── middleware/
├── data/
├── Output Screenshots/
├── server.js
├── package.json
└── README.md
```

## API Endpoints

### Projects

GET api/projects

POST api/projects

### Tasks

GET api/tasks

POST api/tasks

PUT api/tasks/:id

DELETE api/tasks/:id

## Example of Creating a Project

POST api/projects

{

"name": "E-Commerce Platform",
"owner": "Anusha"

}

## Example of Creating a Task

POST api/tasks

{

"title": "Build Login API",
"projectId": 1780903987799

}

## API Demonstration

### Application Startup & Server Status

![Application Startup](Task-2/Output%20Screenshots/Backend%20output.png)

### Project Creation Endpoint

![Project Creation](Task-2/Output%20Screenshots/POST%20apiprojects.png)

### Project Retrieval Endpoint

![Project Retrieval](Task-2/Output%20Screenshots/GET%20apiprojects.png)

### Task Creation Endpoint

![Task Creation](Task-2/Output%20Screenshots/POST%20apitasks.png)

### Task Retrieval Endpoint

![Task Retrieval](Task-2/Output%20Screenshots/GET%20apitasks.png)

### Task Status Update Endpoint

![Task Status Update](Task-2/Output%20Screenshots/PUT%20apitasksid.png)

### Task Deletion Endpoint

![Task Deletion](Task-2/Output%20Screenshots/DELETE%20apitaskid.png)

## Important Concepts learned

* REST API design
* Express route management
* CRUD operations
* HTTP methods
* JSON request handling
* Input validation
* Backend architecture

## Author

Kummari Anusha
