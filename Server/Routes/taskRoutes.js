
const express = require('express');
const mongoose = require('mongoose');
const Task = require('../model/task');

const router = express.Router();

// CREATE TASK - POST /api/tasks
router.post('/', async (req, res, next) => {
    try {
        const { title, description, isCompleted, dueDate } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({
                message: 'Task title is required'
            });
        }

        const task = await Task.create({
            title,
            description,
            isCompleted,
            dueDate
        });

        res.status(201).json({
            message: 'Task created successfully',
            task
        });

    } catch (error) {
        next(error);
    }
});


// READ ALL TASKS - GET /api/tasks
router.get('/', async (req, res, next) => {
    try {
        const filter = {};

        if (req.query.completed !== undefined) {
            if (!['true', 'false'].includes(req.query.completed)) {
                return res.status(400).json({
                    message: 'completed must be true or false'
                });
            }

            filter.isCompleted = req.query.completed === 'true';
        }

        const tasks = await Task.find(filter);

        res.status(200).json({
            count: tasks.length,
            tasks
        });

    } catch (error) {
        next(error);
    }
});


// READ INDIVIDUAL TASK - GET /api/tasks/:id
router.get('/:id', async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: 'Invalid task ID'
            });
        }

        const task = await Task.findById(id);

        if (!task) {
            return res.status(404).json({
                message: 'Task not found'
            });
        }

        res.status(200).json(task);

    } catch (error) {
        next(error);
    }
});


// UPDATE TASK - PUT /api/tasks/:id
router.put('/:id', async (req, res, next) => {
    try {
        const { id } = req.params;
        const { title, description, isCompleted, dueDate } = req.body;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: 'Invalid task ID'
            });
        }

        if (!title || !title.trim()) {
            return res.status(400).json({
                message: 'Task title is required'
            });
        }

        const updatedTask = await Task.findByIdAndUpdate(
            id,
            {
                title,
                description,
                isCompleted,
                dueDate
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedTask) {
            return res.status(404).json({
                message: 'Task not found'
            });
        }

        res.status(200).json({
            message: 'Task updated successfully',
            task: updatedTask
        });

    } catch (error) {
        next(error);
    }
});


// DELETE TASK - DELETE /api/tasks/:id
router.delete('/:id', async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: 'Invalid task ID'
            });
        }

        const deletedTask = await Task.findByIdAndDelete(id);

        if (!deletedTask) {
            return res.status(404).json({
                message: 'Task not found'
            });
        }

        res.status(200).json({
            message: 'Task deleted successfully',
            task: deletedTask
        });

    } catch (error) {
        next(error);
    }
});

module.exports = router;
