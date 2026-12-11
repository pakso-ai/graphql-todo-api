import {
    getAllTodoItems,
    getTodoItemById,
    addTodoItem,
    updateTodoItem,
    deleteTodoItem
} from './databases/todoitemsdb.js'

export const resolvers = {
    Query: {
        getAllTodoItems: () => getAllTodoItems(),

        getTodoItemById: (_, args) =>
            getTodoItemById(args.id)
    },

    Mutation: {
        addTodoItem: (_, args) =>
            addTodoItem(args),

        updateTodoItem: (_, args) =>
            updateTodoItem(args.id, args),

        deleteTodoItem: (_, args) =>
            deleteTodoItem(args.id)
    }
}
