
export const typeDefs = `
    """
    Represents a Todo item stored in the database.
    """
    type TodoItem {
        "Unique identifier for the Todo item"
        id: ID!
        "Title of the Todo item"
        title: String!
        "Description of the Todo item"
        description: String
        "Current state of the Todo item"
        state: String!
        "Due date of the Todo item"
        dueDate: String
        "Date when the Todo item was created"
        createdAt: String
        "Date when the Todo item was last updated"
        updatedAt: String
    }

    """
    Root query type defining the available read operations.
    """
    type Query {
        """
        Retrieve all Todo items from the database.
        """
        getAllTodoItems: [TodoItem!]!

        """
        Retrieve a specific Todo item using its ID.
        """
        getTodoItemById(id: ID!): TodoItem
    }

    """
    Root mutation type defining operations that modify Todo items.
    """
    type Mutation {
        """
        Add a new Todo item to the database.
        """
        addTodoItem(
            title: String!
            description: String
            state: String
            dueDate: String
        ): TodoItem!

        """
        Update an existing Todo item.
        """
        updateTodoItem(
            id: ID!
            title: String
            description: String
            state: String
            dueDate: String
        ): TodoItem

        """
        Delete a Todo item using its ID.
        """
        deleteTodoItem(id: ID!): Boolean!
    }
`
