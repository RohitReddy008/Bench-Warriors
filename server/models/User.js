import { DataTypes } from 'sequelize';
import bcrypt from 'bcryptjs';
import sequelize from '../config/database.js';

const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false,
    validate: {
      notEmpty: { msg: 'Please provide a name' }
    }
  },
  email: {
    type: DataTypes.STRING(100),
    allowNull: false,
    unique: true,
    validate: {
      isEmail: { msg: 'Please provide a valid email' },
      is: {
        args: /^1NH[0-9]{2}[A-Z]{2,4}[0-9]{2,3}@newhorizonindia\.edu$/i,
        msg: 'Please provide a valid NHCE email'
      }
    }
  },
  password: {
    type: DataTypes.STRING(255),
    allowNull: false,
    validate: {
      len: {
        args: [6, 255],
        msg: 'Password must be at least 6 characters'
      }
    }
  },
  usn: {
    type: DataTypes.STRING(11),
    allowNull: false,
    unique: true,
    validate: {
      is: {
        args: /^1NH[0-9]{2}[A-Z]{2,4}[0-9]{2,3}$/i,
        msg: 'Please provide a valid USN'
      }
    },
    set(value) {
      this.setDataValue('usn', value.toUpperCase());
    }
  },
  department: {
    type: DataTypes.ENUM('AIML', 'AS', 'CSE', 'CDS', 'CE', 'EC', 'EE', 'IS', 'ISE', 'ME', 'MBA', 'MCA'),
    allowNull: false,
    validate: {
      notEmpty: { msg: 'Please provide department' }
    }
  },
  year: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      min: { args: 1, msg: 'Year must be between 1 and 4' },
      max: { args: 4, msg: 'Year must be between 1 and 4' }
    }
  },
  verified: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  reputation: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  badges: {
    type: DataTypes.JSON,
    defaultValue: []
  },
  avatar: {
    type: DataTypes.STRING(255),
    defaultValue: ''
  }
}, {
  timestamps: true,
  hooks: {
    beforeCreate: async (user) => {
      if (user.password) {
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(user.password, salt);
      }
    },
    beforeUpdate: async (user) => {
      if (user.changed('password')) {
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(user.password, salt);
      }
    }
  }
});

User.prototype.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

export default User;
