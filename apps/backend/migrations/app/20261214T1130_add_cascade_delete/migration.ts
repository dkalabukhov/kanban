#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/9e4e41a5e396c23ffbdd55ac778eeb8613b923e831c89f11ccbdaf95f190724e/contract';
import startContract from '../../snapshots/9e4e41a5e396c23ffbdd55ac778eeb8613b923e831c89f11ccbdaf95f190724e/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/e8ec806c140c7d37743c4b4ac1f8da4789daefffa56aa93dd68c09f739b4a6be/contract';
import endContract from '../../snapshots/e8ec806c140c7d37743c4b4ac1f8da4789daefffa56aa93dd68c09f739b4a6be/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropConstraint({
        schema: 'public',
        table: 'board_members',
        constraint: 'board_members_board_id_fkey',
        kind: 'foreignKey',
      }),
      this.dropConstraint({
        schema: 'public',
        table: 'board_members',
        constraint: 'board_members_member_id_fkey',
        kind: 'foreignKey',
      }),
      this.dropConstraint({
        schema: 'public',
        table: 'card_executors',
        constraint: 'card_executors_card_id_fkey',
        kind: 'foreignKey',
      }),
      this.dropConstraint({
        schema: 'public',
        table: 'card_executors',
        constraint: 'card_executors_executor_id_fkey',
        kind: 'foreignKey',
      }),
      this.dropConstraint({
        schema: 'public',
        table: 'cards',
        constraint: 'cards_column_id_fkey',
        kind: 'foreignKey',
      }),
      this.dropConstraint({
        schema: 'public',
        table: 'columns',
        constraint: 'columns_board_id_fkey',
        kind: 'foreignKey',
      }),
      this.dropConstraint({
        schema: 'public',
        table: 'comments',
        constraint: 'comments_card_id_fkey',
        kind: 'foreignKey',
      }),
      this.dropConstraint({
        schema: 'public',
        table: 'comments',
        constraint: 'comments_user_id_fkey',
        kind: 'foreignKey',
      }),
      this.dropNotNull({ schema: 'public', table: 'comments', column: 'user_id' }),
      this.addForeignKey({
        schema: 'public',
        table: 'board_members',
        foreignKey: {
          name: 'board_members_board_id_fkey',
          columns: ['board_id'],
          references: { schema: 'public', table: 'boards', columns: ['board_id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'board_members',
        foreignKey: {
          name: 'board_members_member_id_fkey',
          columns: ['member_id'],
          references: { schema: 'public', table: 'users', columns: ['user_id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'card_executors',
        foreignKey: {
          name: 'card_executors_card_id_fkey',
          columns: ['card_id'],
          references: { schema: 'public', table: 'cards', columns: ['card_id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'card_executors',
        foreignKey: {
          name: 'card_executors_executor_id_fkey',
          columns: ['executor_id'],
          references: { schema: 'public', table: 'users', columns: ['user_id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'cards',
        foreignKey: {
          name: 'cards_column_id_fkey',
          columns: ['column_id'],
          references: { schema: 'public', table: 'columns', columns: ['column_id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'columns',
        foreignKey: {
          name: 'columns_board_id_fkey',
          columns: ['board_id'],
          references: { schema: 'public', table: 'boards', columns: ['board_id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'comments',
        foreignKey: {
          name: 'comments_card_id_fkey',
          columns: ['card_id'],
          references: { schema: 'public', table: 'cards', columns: ['card_id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'comments',
        foreignKey: {
          name: 'comments_user_id_fkey',
          columns: ['user_id'],
          references: { schema: 'public', table: 'users', columns: ['user_id'] },
          onDelete: 'setNull',
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
