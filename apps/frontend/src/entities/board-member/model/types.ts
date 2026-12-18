export type BoardMember = {
    boardId: number;
    boardMemberId: number;
    boardRoleId: number;
    memberId: number;
    createdAt: string;
    updatedAt: string;
    member: {
        userId: number;
        name: string;
        email: string;
        photo: string | null;
    };
    boardRole: {
        roleId: number;
        roleName: 'owner' | 'admin' | 'member';
    };
};