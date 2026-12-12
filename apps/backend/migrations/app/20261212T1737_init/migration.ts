#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/9e4e41a5e396c23ffbdd55ac778eeb8613b923e831c89f11ccbdaf95f190724e/contract';
import endContract from '../../snapshots/9e4e41a5e396c23ffbdd55ac778eeb8613b923e831c89f11ccbdaf95f190724e/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, fn, primaryKey, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createSchema({ schema: 'public' }),
      this.createTable({
        schema: 'public',
        table: 'board_members',
        columns: [
          col('board_id', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('board_member_id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('board_role_id', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('created_at', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('member_id', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('updated_at', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [primaryKey(['board_member_id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'board_roles',
        columns: [
          col('role_id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('role_name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['role_id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'boards',
        columns: [
          col('board_id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('board_name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('created_at', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('description', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('owner_id', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('updated_at', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [primaryKey(['board_id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'card_executors',
        columns: [
          col('card_executor_id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('card_id', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('executor_id', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [primaryKey(['card_executor_id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'cards',
        columns: [
          col('card_id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('column_id', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('created_at', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('deadline', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('description', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('position', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('title', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updated_at', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [primaryKey(['card_id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'columns',
        columns: [
          col('board_id', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('column_id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('column_name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('created_at', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('position', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('updated_at', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [primaryKey(['column_id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'comments',
        columns: [
          col('card_id', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('comment_id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('content', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('created_at', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('updated_at', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('user_id', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [primaryKey(['comment_id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'system_roles',
        columns: [
          col('role_id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('role_name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['role_id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'users',
        columns: [
          col('created_at', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('email', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('password_hash', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('photo', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('role_id', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('updated_at', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('user_id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [primaryKey(['user_id'])],
      }),
      this.addUnique({
        schema: 'public',
        table: 'board_members',
        constraint: 'board_members_board_id_member_id_key',
        columns: ['board_id', 'member_id'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'board_roles',
        constraint: 'board_roles_role_name_key',
        columns: ['role_name'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'card_executors',
        constraint: 'card_executors_executor_id_card_id_key',
        columns: ['executor_id', 'card_id'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'cards',
        constraint: 'cards_column_id_position_key',
        columns: ['column_id', 'position'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'columns',
        constraint: 'columns_board_id_column_name_key',
        columns: ['board_id', 'column_name'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'columns',
        constraint: 'columns_board_id_position_key',
        columns: ['board_id', 'position'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'system_roles',
        constraint: 'system_roles_role_name_key',
        columns: ['role_name'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'users',
        constraint: 'users_email_key',
        columns: ['email'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'board_members',
        index: 'board_members_board_id_idx_22d32546',
        columns: ['board_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'board_members',
        index: 'board_members_board_role_id_idx_62edf473',
        columns: ['board_role_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'board_members',
        index: 'board_members_member_id_idx_10d5a0e2',
        columns: ['member_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'boards',
        index: 'boards_owner_id_idx_ade9f347',
        columns: ['owner_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'card_executors',
        index: 'card_executors_card_id_idx_f8ee65d6',
        columns: ['card_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'card_executors',
        index: 'card_executors_executor_id_idx_3cfeafb4',
        columns: ['executor_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'cards',
        index: 'cards_column_id_idx_81374a1c',
        columns: ['column_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'columns',
        index: 'columns_board_id_idx_22d32546',
        columns: ['board_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'comments',
        index: 'comments_card_id_idx_f8ee65d6',
        columns: ['card_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'comments',
        index: 'comments_user_id_idx_6c952402',
        columns: ['user_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'users',
        index: 'users_role_id_idx_d9467c50',
        columns: ['role_id'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'board_members',
        foreignKey: {
          name: 'board_members_board_id_fkey',
          columns: ['board_id'],
          references: { schema: 'public', table: 'boards', columns: ['board_id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'board_members',
        foreignKey: {
          name: 'board_members_board_role_id_fkey',
          columns: ['board_role_id'],
          references: { schema: 'public', table: 'board_roles', columns: ['role_id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'board_members',
        foreignKey: {
          name: 'board_members_member_id_fkey',
          columns: ['member_id'],
          references: { schema: 'public', table: 'users', columns: ['user_id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'boards',
        foreignKey: {
          name: 'boards_owner_id_fkey',
          columns: ['owner_id'],
          references: { schema: 'public', table: 'users', columns: ['user_id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'card_executors',
        foreignKey: {
          name: 'card_executors_card_id_fkey',
          columns: ['card_id'],
          references: { schema: 'public', table: 'cards', columns: ['card_id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'card_executors',
        foreignKey: {
          name: 'card_executors_executor_id_fkey',
          columns: ['executor_id'],
          references: { schema: 'public', table: 'users', columns: ['user_id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'cards',
        foreignKey: {
          name: 'cards_column_id_fkey',
          columns: ['column_id'],
          references: { schema: 'public', table: 'columns', columns: ['column_id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'columns',
        foreignKey: {
          name: 'columns_board_id_fkey',
          columns: ['board_id'],
          references: { schema: 'public', table: 'boards', columns: ['board_id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'comments',
        foreignKey: {
          name: 'comments_card_id_fkey',
          columns: ['card_id'],
          references: { schema: 'public', table: 'cards', columns: ['card_id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'comments',
        foreignKey: {
          name: 'comments_user_id_fkey',
          columns: ['user_id'],
          references: { schema: 'public', table: 'users', columns: ['user_id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'users',
        foreignKey: {
          name: 'users_role_id_fkey',
          columns: ['role_id'],
          references: { schema: 'public', table: 'system_roles', columns: ['role_id'] },
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
