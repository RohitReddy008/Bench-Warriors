import User from './User.js';
import Product from './Product.js';
import Order from './Order.js';
import SkillExchange from './SkillExchange.js';
import Stream from './Stream.js';

// Define associations
User.hasMany(SkillExchange, { foreignKey: 'userId' });
SkillExchange.belongsTo(User, { foreignKey: 'userId' });

User.hasMany(Stream, { foreignKey: 'userId' });
Stream.belongsTo(User, { foreignKey: 'userId' });

export { User, Product, Order, SkillExchange, Stream };
