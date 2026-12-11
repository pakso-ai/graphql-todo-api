import { pool } from './mariadb.js'
import { v4 as uuidv4 } from 'uuid'

// Get all Todo items
export const getAllTodoItems = async () => {
    let conn
    try {
        conn = await pool.getConnection()

        const rows = await conn.query(
            'SELECT * FROM todoitems'
        )

        return rows
    } catch (error) {
        console.error('Database error:', error)
        throw error
    } finally {
        if (conn) conn.release()
    }
}

// Get one Todo item by ID
export const getTodoItemById = async (id) => {
    let conn
    try {
        conn = await pool.getConnection()

        const rows = await conn.query(
            'SELECT * FROM todoitems WHERE id = ?',
            [id]
        )

        return rows.length > 0 ? rows[0] : null
    } catch (error) {
        console.error('Database error:', error)
        throw error
    } finally {
        if (conn) conn.release()
    }
}

// Add a new Todo item
export const addTodoItem = async (newTodoItem) => {
    let conn
    try {
        conn = await pool.getConnection()

        const newId = uuidv4()

        await conn.query(
            `INSERT INTO todoitems
            (id, title, description, state, dueDate, createdAt, updatedAt)
            VALUES (?, ?, ?, ?, ?, NOW(), NOW())`,
            [
                newId,
                newTodoItem.title,
                newTodoItem.description ?? null,
                newTodoItem.state ?? 'todo',
                newTodoItem.dueDate ?? null
            ]
        )

        await conn.commit()

        const rows = await conn.query(
            'SELECT * FROM todoitems WHERE id = ?',
            [newId]
        )

        return rows[0]
    } catch (error) {
        if (conn) await conn.rollback()
        console.error('Database error:', error)
        throw error
    } finally {
        if (conn) conn.release()
    }
}

// Update an existing Todo item
export const updateTodoItem = async (id, updatedTodoItem) => {
    let conn
    try {
        conn = await pool.getConnection()

        const existingRows = await conn.query(
            'SELECT * FROM todoitems WHERE id = ?',
            [id]
        )

        if (existingRows.length === 0) {
            return null
        }

        const allowedFields = [
            'title',
            'description',
            'state',
            'dueDate'
        ]

        const updates = []
        const values = []

        for (const field of allowedFields) {
            if (Object.hasOwn(updatedTodoItem, field)) {
                updates.push(`${field} = ?`)
                values.push(updatedTodoItem[field])
            }
        }

        if (updates.length > 0) {
            updates.push('updatedAt = NOW()')
            values.push(id)

            await conn.query(
                `UPDATE todoitems SET ${updates.join(', ')}
                WHERE id = ?`,
                values
            )

            await conn.commit()
        }

        const rows = await conn.query(
            'SELECT * FROM todoitems WHERE id = ?',
            [id]
        )

        return rows[0]
    } catch (error) {
        if (conn) await conn.rollback()
        console.error('Database error:', error)
        throw error
    } finally {
        if (conn) conn.release()
    }
}

// Delete a Todo item
export const deleteTodoItem = async (id) => {
    let conn
    try {
        conn = await pool.getConnection()

        const result = await conn.query(
            'DELETE FROM todoitems WHERE id = ?',
            [id]
        )

        await conn.commit()

        return result.affectedRows > 0
    } catch (error) {
        if (conn) await conn.rollback()
        console.error('Database error:', error)
        throw error
    } finally {
        if (conn) conn.release()
    }
}
