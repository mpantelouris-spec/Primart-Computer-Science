import { Knex } from 'knex';

export async function up(knex: Knex): Promise<void> {
  return knex.schema.createTable('users', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.string('email').unique().notNullable();
    table.string('username').unique().notNullable();
    table.string('password_hash').notNullable();
    table.enum('role', ['student', 'teacher', 'parent', 'admin']).notNullable();
    table.string('avatar_url').nullable();
    table.boolean('is_active').defaultTo(true).notNullable();
    table.timestamp('last_login').nullable();
    table.timestamps(true, true); // created_at, updated_at with auto-timestamps

    // Indexes for faster queries
    table.index('email');
    table.index('username');
    table.index('role');
  });
}

export async function down(knex: Knex): Promise<void> {
  return knex.schema.dropTableIfExists('users');
}
