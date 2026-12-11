# GraphQL Todo API

## About the project
This is my GraphQL API assignment. I created it by modifying my existing GraphQL server to work with the Todo items from my previous REST API assignment.The API allows users to add, view, update and delete Todo items. The data is stored in the MariaDB database provided for the course.

## Technologies
I used the following technologies in this project:
- Node.js
- JavaScript
- GraphQL
- Apollo Server 5
- MariaDB
- UUID

## Database

The project uses the RestAPI database on the course MariaDB server. I use the existing todoitems table.

The table contains these fields:

  Field  Description 

  id | Unique ID for each Todo item |
  title | Title of the task |
  description | Description of the task |
  state | Task status: todo, doing or done |
  dueDate | Due date of the task |
  createdAt | Date when the task was created |
  updatedAt | Date when the task was last updated |

## How to start the project
First, install the required packages:
bash
npm install

Then start the server:
npm start


The GraphQL API can be opened in a browser at:

http://localhost:4000/

## Queries

### Get all Todo items

This query shows all Todo items in the database.
graphql
query {
  getAllTodoItems {
    id
    title
    description
    state
    dueDate
    createdAt
    updatedAt
  }
}


### Get one Todo item

This query gets a Todo item using its ID.
graphql
query {
  getTodoItemById(id: "YOUR_TODO_ID") {
    id
    title
    description
    state
  }
}


## Mutations

### Add a Todo item

This mutation creates a new Todo item.
graphql
mutation {
  addTodoItem(
    title: "Complete assignment"
    description: "Finish the GraphQL assignment"
    state: "todo"
  ) {
    id
    title
    description
    state
  }
}


### Update a Todo item

This mutation changes an existing Todo item.
graphql
mutation {
  updateTodoItem(
    id: "YOUR_TODO_ID"
    title: "Updated task"
    state: "doing"
  ) {
    id
    title
    description
    state
  }
}


### Delete a Todo item

This mutation deletes a Todo item using its ID.
graphql
mutation {
  deleteTodoItem(id: "YOUR_TODO_ID")
}

The result is `true` if the item was deleted successfully.

## Project structure

The project is organised into folders for database operations, services and tests.

- databases contains the database connection and database functions.
- services contains authentication and rate-limiting functions.
- tests contains the project tests.
- app.js starts the GraphQL server.
- `typedefs.js contains the GraphQL schema.
- resolvers.js connects the GraphQL operations to the database functions.

## Testing

I tested the main GraphQL operations using Apollo Sandbox.I tested getting all Todo items, getting one item by ID, adding a new item, updating an item and deleting an item.All these operations worked with the MariaDB database during my tests.