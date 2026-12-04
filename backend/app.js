const express = require('express');

const app = express();
app.use(express.json());

let tasks = [];
let nextId = 1;

app.get('/tasks', (req, res) => {
	res.json(tasks);
});

app.post('/tasks', (req, res) => {
	const { title, description = '' } = req.body || {};

	if (typeof title !== 'string' || !title.trim()) {
		return res.status(400).json({ error: 'A non-empty title is required.' });
	}

	const task = {
		id: nextId++,
		title: title.trim(),
		description: typeof description === 'string' ? description : '',
		completed: false,
	};

	tasks.push(task);
	return res.status(201).json(task);
});

if (require.main === module) {
	const port = process.env.PORT || 3000;
	app.listen(port, () => console.log(`Task API listening on port ${port}`));
}

module.exports = app;
