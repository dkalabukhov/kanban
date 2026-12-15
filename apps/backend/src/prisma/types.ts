import type { Models } from './contract.js';
import type { Scalars, Shape } from '@prisma/orm-postgres/family-contract/types';

export type User = Scalars<Models.public_User>;
export type UserWithRole = Shape<
    Models.public_User,
    { '+': 'role' }
>;
export type PublicUser = Omit<User, 'passwordHash'>;
export type Board = Scalars<Models.public_Board>;
export type Card = Scalars<Models.public_Card>;
export type Column = Scalars<Models.public_Column>;
export type Comment = Scalars<Models.public_Comment>;
export type BoardMemberWithRole = Shape<
    Models.public_BoardMember,
    { '+': 'boardRole' }
>;