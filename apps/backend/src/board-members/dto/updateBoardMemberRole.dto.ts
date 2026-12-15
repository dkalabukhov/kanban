import { IsEnum, IsInt, IsPositive } from "class-validator";

enum Roles {
    member = 'member',
    admin = 'admin',
}

export class UpdateBoardMemberRoleDto {
    @IsEnum(Roles)
    newRole: Roles

    @IsPositive()
    @IsInt()
    boardId: number
}