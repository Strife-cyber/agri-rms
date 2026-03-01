const { faker } = require('@faker-js/faker');
const bcrypt = require('bcryptjs');
const { User, Farm, Plot, Activity, Stock, Setting } = require('./src/models');
const sequelize = require('./src/config/database');

const seed = async () => {
  try {
    console.log('Starting seeding process...');
    await sequelize.sync({ force: true });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);

    // 1. Create Organization Settings
    await Setting.create({
      org_name: 'AgriCorp Global',
      timezone: 'Europe/Paris',
      notifications: { stock_alerts: true, weekly_reports: true }
    });

    // 2. Create Farms
    const farms = [];
    for (let i = 0; i < 5; i++) {
      const farm = await Farm.create({
        name: faker.company.name() + ' Farm',
        location: faker.location.streetAddress(),
        city: faker.location.city(),
        surface_total: faker.number.float({ min: 50, max: 500, fractionDigits: 2 }),
        culture_type: faker.helpers.arrayElement(['Cereals', 'Vineyards', 'Orchards', 'Vegetables']),
        status: faker.helpers.arrayElement(['active', 'maintenance']),
      });
      farms.push(farm);
    }

    // 3. Create Users
    const users = [];
    // Admin
    const admin = await User.create({
      firstname: 'Admin',
      lastname: 'User',
      email: 'admin@example.com',
      password: hashedPassword,
      role: 'admin',
      farm_id: farms[0].id,
      status: 'active'
    });
    users.push(admin);

    // Managers and Operators
    for (let i = 0; i < 15; i++) {
      const user = await User.create({
        firstname: faker.person.firstName(),
        lastname: faker.person.lastName(),
        email: faker.internet.email(),
        password: hashedPassword,
        role: faker.helpers.arrayElement(['manager', 'operator']),
        farm_id: faker.helpers.arrayElement(farms).id,
        status: 'active',
        last_login: faker.date.recent()
      });
      users.push(user);
    }

    // 4. Create Plots
    const plots = [];
    for (const farm of farms) {
      const plotCount = faker.number.int({ min: 3, max: 8 });
      for (let i = 0; i < plotCount; i++) {
        const plot = await Plot.create({
          name: 'Plot ' + faker.string.alphanumeric(3).toUpperCase(),
          farm_id: farm.id,
          culture: farm.culture_type,
          surface: faker.number.float({ min: 5, max: 50, fractionDigits: 2 }),
          geo_json: { type: 'Polygon', coordinates: [] },
          last_activity: faker.date.recent()
        });
        plots.push(plot);
      }
    }

    // 5. Create Stocks
    const stockTypes = ['FERTILIZER', 'PHYTO', 'SEED'];
    for (let i = 0; i < 20; i++) {
      await Stock.create({
        name: faker.commerce.productName(),
        type: faker.helpers.arrayElement(stockTypes),
        quantity: faker.number.float({ min: 0, max: 1000, fractionDigits: 2 }),
        unit: faker.helpers.arrayElement(['kg', 'L']),
        threshold: faker.number.float({ min: 10, max: 50, fractionDigits: 2 }),
        warehouse: 'Warehouse ' + faker.helpers.arrayElement(['A', 'B', 'C', 'D'])
      });
    }

    // 6. Create Activities
    const activityTypes = ['PHYTO', 'SEEDING', 'HARVEST', 'OTHER'];
    const statuses = ['pending', 'in_progress', 'completed'];
    
    for (let i = 0; i < 50; i++) {
      const plot = faker.helpers.arrayElement(plots);
      const operator = faker.helpers.arrayElement(users);
      
      await Activity.create({
        plot_id: plot.id,
        type: faker.helpers.arrayElement(activityTypes),
        input_id: faker.number.int({ min: 1, max: 20 }),
        quantity: faker.number.float({ min: 1, max: 100, fractionDigits: 2 }),
        operator_id: operator.id,
        date: faker.date.between({ from: '2023-01-01', to: '2024-12-31' }),
        notes: faker.lorem.sentence(),
        status: faker.helpers.arrayElement(statuses)
      });
    }

    console.log(`
Seeding complete:
- 1 Organization Setting
- ${farms.length} Farms
- ${users.length} Users
- ${plots.length} Plots
- 20 Stock items
- 50 Activities
    `);
    process.exit();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seed();
