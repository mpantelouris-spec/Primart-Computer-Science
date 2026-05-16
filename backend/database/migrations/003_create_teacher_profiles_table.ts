import { Knex } from 'knex';

export async function up(knex: Knex): Promise<void> {
  return knex.schema.createTable('teacher_profiles', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.uuid('user_id').notNullable().unique();
    table.foreign('user_id').references('id').inTable('users').onDelete('CASCADE');

    table.string('school').nullable();
    table.string('specialization').nullable();
    table.boolean('verified').defaultTo(false).notNullable();
    table.timestamps(true, true);

    // Indexes
    table.index('user_id');
    table.index('verified');
  });
}

export async function down(knex: Knex): Promise<void> {
  return knex.schema.dropTableIfExists('teacher_profiles');
}
