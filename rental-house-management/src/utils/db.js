const path = require('path');
const fs = require('fs');
const knex = require('knex');

const dbPath = path.join(__dirname, '..', '..', 'db', 'rental.sqlite');
const dbFolder = path.dirname(dbPath);

if (!fs.existsSync(dbFolder)) {
  fs.mkdirSync(dbFolder, { recursive: true });
}

const db = knex({
  client: 'sqlite3',
  connection: { filename: dbPath },
  useNullAsDefault: true,
});

async function initializeDatabase() {
  await db.schema.hasTable('users').then(async (exists) => {
    if (!exists) {
      await db.schema.createTable('users', (table) => {
        table.increments('id');
        table.string('name');
        table.string('email').unique();
        table.string('role');
        table.string('password');
        table.boolean('active').defaultTo(true);
        table.timestamps(true, true);
      });
      await db('users').insert({
        name: 'Admin',
        email: 'admin@rental.local',
        role: 'admin',
        password: '$2a$10$N8/zL7G.J2vQLu8MFOafW.089hLhSNqK1Wbhb/pe4Iy1X4e0CUN7m'
      });
    }
  });

  await db.schema.hasTable('rooms').then(async (exists) => {
    if (!exists) {
      await db.schema.createTable('rooms', (table) => {
        table.increments('id');
        table.string('name');
        table.string('description', 1024);
        table.decimal('rent', 10, 2).defaultTo(0);
        table.boolean('available').defaultTo(true);
        table.json('images');
        table.timestamps(true, true);
      });
    }
  });

  await db.schema.hasTable('payments').then(async (exists) => {
    if (!exists) {
      await db.schema.createTable('payments', (table) => {
        table.increments('id');
        table.integer('tenantId').unsigned();
        table.integer('roomId').unsigned();
        table.string('paymentType');
        table.decimal('amount', 10, 2).defaultTo(0);
        table.string('status');
        table.text('receiptUrl');
        table.string('reference');
        table.datetime('paidAt');
        table.timestamps(true, true);
      });
    }
  });

  await db.schema.hasTable('requests').then(async (exists) => {
    if (!exists) {
      await db.schema.createTable('requests', (table) => {
        table.increments('id');
        table.integer('tenantId').unsigned();
        table.integer('roomId').unsigned();
        table.string('type');
        table.string('subject');
        table.text('message');
        table.string('attachmentUrl');
        table.string('status').defaultTo('open');
        table.timestamps(true, true);
      });
    }
  });

  await db.schema.hasTable('settings').then(async (exists) => {
    if (!exists) {
      await db.schema.createTable('settings', (table) => {
        table.increments('id');
        table.string('key').unique();
        table.text('value');
        table.timestamps(true, true);
      });

      const defaults = [
        { key: 'visitorFooter', value: 'Managed by Rental House System' },
        { key: 'visitorBackground', value: '' },
        { key: 'paymentMethods', value: JSON.stringify({ gcash: '', paymaya: '', bank: '' }) },
        { key: 'telegramToken', value: '' },
        { key: 'telegramChatId', value: '' },
        { key: 'smsApiKey', value: '' },
        { key: 'smsSender', value: '' }
      ];

      await db('settings').insert(defaults);
    }
  });

  await db.schema.hasTable('notifications').then(async (exists) => {
    if (!exists) {
      await db.schema.createTable('notifications', (table) => {
        table.increments('id');
        table.string('channel');
        table.string('target');
        table.string('message');
        table.boolean('enabled').defaultTo(false);
        table.timestamps(true, true);
      });
    }
  });
}

module.exports = { db, initializeDatabase };