
import {
    Column,
    CreateDateColumn,
    Entity,
    Index,
    JoinColumn,
    ManyToOne,
    PrimaryGeneratedColumn,
} from "typeorm";

import { User } from "../../users/user.entity.js";

export enum AuthProvider {
    APPLE = "apple",
    GOOGLE = "google",
}

@Entity({ name: "auth_identities" })
@Index("UQ_auth_identity_provider_subject", ["provider", "providerSubject"], {
    unique: true,
})
export class AuthIdentity {
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Column({ name: "user_id", type: "uuid" })
    userId!: string;

    @ManyToOne(() => User, { onDelete: "CASCADE" })
    @JoinColumn({ name: "user_id" })
    user!: User;

    @Column({ type: "varchar", length: 20 })
    provider!: AuthProvider;

    @Column({ name: "provider_subject", type: "varchar", length: 255 })
    providerSubject!: string;

    @CreateDateColumn({ name: "created_at", type: "timestamptz" })
    createdAt!: Date;
}
