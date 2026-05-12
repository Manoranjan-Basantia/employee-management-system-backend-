module.exports = (sequelize, DataTypes) => {
  const Employee = sequelize.define("employees", {
    employeeId: {
      type: DataTypes.STRING,
    },

    name: {
      type: DataTypes.STRING,
    },

    email: {
      type: DataTypes.STRING,
    },

    department: {
      type: DataTypes.STRING,
    },

    designation: {
      type: DataTypes.STRING,
    },

    salary: {
      type: DataTypes.FLOAT,
    },

    joiningDate: {
      type: DataTypes.DATEONLY,
    },
  });

  return Employee;
};
