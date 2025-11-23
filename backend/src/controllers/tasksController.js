import { prisma } from '../lib/db.js';

export async function listTasks(req, res){
  try {
    const tasks = await prisma.task.findMany({ where: { userId: req.userId }, orderBy: { createdAt: 'desc' }});
    res.json({ tasks });
  } catch(err){
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
}

export async function createTask(req, res){
  try {
    const { title, description, dueDate } = req.body;
    if(!title) return res.status(400).json({ error: 'Title required' });
    const task = await prisma.task.create({ data: { userId: req.userId, title, description, dueDate: dueDate ? new Date(dueDate) : null }});
    res.json({ task });
  } catch(err){
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
}

export async function updateTask(req, res){
  try {
    const id = Number(req.params.id);
    const { title, description, dueDate, completed } = req.body;
    const task = await prisma.task.updateMany({ where: { id, userId: req.userId }, data: { title, description, dueDate: dueDate ? new Date(dueDate) : null, completed }});
    if(task.count === 0) return res.status(404).json({ error: 'Not found' });
    res.json({ ok: true });
  } catch(err){
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
}

export async function deleteTask(req, res){
  try {
    const id = Number(req.params.id);
    await prisma.task.deleteMany({ where: { id, userId: req.userId }});
    res.json({ ok: true });
  } catch(err){
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
}
