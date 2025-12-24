const app = require('./app');
const db = require('./models');

db.sequelize.sync({ alter: true })
  .then(() => {
    console.log('DB Connected');
    app.listen(4000, () => {
      console.log('Server running on port 4000');
    });
  })
  .catch(console.error);
