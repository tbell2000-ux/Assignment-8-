const { Sequelize, DataTypes } = require('sequelize');
require('dotenv').config();

const db = new Sequelize({
  dialect: 'sqlite',
  storage: `database/${process.env.DB_NAME || 'task_management.db'}`,
  logging: false
});

/* USER MODEL */
const User = db.define('User', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  username: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false
  }
});

/* PROJECT MODEL */
const Project = db.define('Project', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  description: DataTypes.TEXT,
  status: {
    type: DataTypes.STRING,
    defaultValue: 'active'
  },
  dueDate: DataTypes.DATE,
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
});

/* TASK MODEL */
const Task = db.define('Task', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false
  },
  description: DataTypes.TEXT,
  completed: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  priority: {
    type: DataTypes.STRING,
    defaultValue: 'medium'
  },
  dueDate: DataTypes.DATE,
  projectId: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
});

/* RELATIONSHIPS */
User.hasMany(Project, { foreignKey: 'userId' });
Project.belongsTo(User, { foreignKey: 'userId' });

Project.hasMany(Task, { foreignKey: 'projectId' });
Task.belongsTo(Project, { foreignKey: 'projectId' });

module.exports = { db, User, Project, Task };

/* Run setup if file executed directly */
async function setupDatabase() {
  try {
    await db.authenticate();
    console.log('Connection successful.');

    await db.sync({ force: true });
    console.log('Tables created successfully.');

    await db.close();
  } catch (error) {
    console.error('Setup failed:', error);
  }
}

if (require.main === module) {
  setupDatabase();
}