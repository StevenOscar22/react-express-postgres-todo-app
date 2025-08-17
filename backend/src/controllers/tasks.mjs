import { prisma } from "../libs/prisma.mjs";

export const getTasks = async (req, res) => {
    try {
        const tasks = await prisma.tasks.findMany({
            orderBy: {
                createdAt: "asc",
            }
        });
        res.status(200).json(tasks);
    } catch (error) {
        console.error("Error fetching tasks:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};

export const createTask = async (req, res) => {
    const { task } = req.body;

    try {
        const taskData = await prisma.tasks.create({
            data: {
                description: task,
                completed: false,
                createdAt: new Date(),
            },
        });
        res.status(201).json(taskData);
    } catch (error) {
        console.error("Error creating task:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};

export const updateTask = async (req, res) => {
    const { id } = req.params;
    try {
        const taskData = await prisma.tasks.update({
            where: { id: id },
            data: {
                ...req.body
            },
        });
        res.status(200).json(taskData);
    } catch (error) {
        console.error("Error updating task:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};

export const deleteTask = async (req, res) => {
    const { id } = req.params;
    try {
        const task = await prisma.tasks.delete({
            where: { id: id },
        });
        res.status(200).json(task);
    } catch (error) {
        console.error("Error deleting task:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};


// export const getTasks = async (req, res) => {
//     const { userId } = req.body;

//     try {
//         const tasks = await prisma.task.findMany({
//             where: {
//                 userId: userId,
//             },
//             orderBy: {
//                 createdAt: "asc",
//             }
//         });
//         res.status(200).json(tasks);
//     } catch (error) {
//         console.error("Error fetching tasks:", error);
//         res.status(500).json({ error: "Internal Server Error" });
//     }
// };

// export const createTask = async (req, res) => {
//     const { title, description, userId } = req.body;

//     try {
//         const task = await prisma.task.create({
//             data: {
//                 title,
//                 description,
//                 userId,
//                 completed: false,
//                 createdAt: new Date(),
//             },
//         });
//         res.status(201).json(task);
//     } catch (error) {
//         console.error("Error creating task:", error);
//         res.status(500).json({ error: "Internal Server Error" });
//     }
// };

// export const updateTask = async (req, res) => {
//     const { id } = req.params;
//     const { title, description, completed } = req.body;
//     try {
//         const task = await prisma.task.update({
//             where: { id: parseInt(id) },
//             data: {
//                 title,
//                 description,
//                 completed,
//             },
//         });
//         res.status(200).json(task);
//     } catch (error) {
//         console.error("Error updating task:", error);
//         res.status(500).json({ error: "Internal Server Error" });
//     }
// };

// export const deleteTask = async (req, res) => {
//     const { id } = req.params;
//     try {
//         const task = await prisma.task.delete({
//             where: { id: parseInt(id) },
//         });
//         res.status(200).json(task);
//     } catch (error) {
//         console.error("Error deleting task:", error);
//         res.status(500).json({ error: "Internal Server Error" });
//     }
// };