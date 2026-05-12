const sequelize = require("../config/db");

const db = {};

db.Sequelize = require("sequelize");
db.sequelize = sequelize;

db.User = require("./user.model")(sequelize, db.Sequelize);
db.Employee = require("./employee.model")(sequelize, db.Sequelize);

module.exports = db;
