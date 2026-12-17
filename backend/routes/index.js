const usersRouter = require('./usersRouter');
const teamsRouter = require('./teamsRouter');
const projectsRouter = require('./projectsRouter');
const tasksRouter = require('./tasksRouter');

function routerAPI(app) {
    app.use('/api/users', usersRouter);
    app.use('/api/teams', teamsRouter);
    app.use('/api/projects', projectsRouter);
    app.use('/api/tasks', tasksRouter);
}

module.exports = routerAPI;
