import { Knex } from 'knex';

export async function up(knex: Knex): Promise<void> {
  return knex.schema.createTable('student_profiles', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.uuid('user_id').notNullable().unique();
    table.foreign('user_id').references('id').inTable('users').onDelete('CASCADE');

    table.enum('year_group', ['3', '4', '5', '6']).notNullable();
    table.string('school').nullable();
    table.integer('xp').defaultTo(0).notNullable();
    table.integer('level').defaultTo(1).notNullable();
    table.integer('streak').defaultTo(0).notNullable();
    table.timestamp('last_activity').nullable();
    table.timestamps(true, true);

    // Indexes
    table.index('user_id');
    table.index('year_group');
  });
}

export async function down(knex: Knex): Promise<void> {
  return knex.schema.dropTableIfExists('student_profiles');
}
