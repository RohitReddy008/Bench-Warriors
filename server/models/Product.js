import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';
import User from './User.js';

const Product = sequelize.define('Product', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  title: {
    type: DataTypes.STRING(200),
    allowNull: false,
    validate: {
      notEmpty: { msg: 'Please provide a title' }
    }
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false,
    validate: {
      notEmpty: { msg: 'Please provide a description' }
    }
  },
  price: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    validate: {
      min: { args: 0, msg: 'Price must be a positive number' }
    }
  },
  category: {
    type: DataTypes.ENUM(
      'Handmade Crafts',
      'Art & Paintings',
      'Digital Art',
      'Photography',
      'Jewelry',
      'Clothing',
      'Home Decor',
      'Stationery',
      'Tech Accessories',
      'Other'
    ),
    allowNull: false,
    validate: {
      notEmpty: { msg: 'Please provide a category' }
    }
  },
  images: {
    type: DataTypes.JSON,
    defaultValue: []
  },
  sellerId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: User,
      key: 'id'
    }
  },
  location: {
    type: DataTypes.STRING(200),
    allowNull: false
  },
  latitude: {
    type: DataTypes.DECIMAL(10, 8),
    allowNull: false
  },
  longitude: {
    type: DataTypes.DECIMAL(11, 8),
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM('available', 'sold', 'reserved'),
    defaultValue: 'available'
  },
  views: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  likes: {
    type: DataTypes.JSON,
    defaultValue: []
  },
  tags: {
    type: DataTypes.JSON,
    defaultValue: []
  },
  arModelUrl: {
    type: DataTypes.STRING(255),
    defaultValue: ''
  }
}, {
  timestamps: true
});

Product.belongsTo(User, { foreignKey: 'sellerId', as: 'seller' });
User.hasMany(Product, { foreignKey: 'sellerId', as: 'products' });

export default Product;
