import { Column, DataType, HasMany, Model, Table } from "sequelize-typescript";
import { Todo } from "src/todos/model/Todos.model";

interface UsersAttr {
    username: string;
    lastname: string;
    phone: string;
    password: string;
}

@Table({
    tableName: "users",
    timestamps: false
})
export class User extends Model<User, UsersAttr> {
    @Column({
        type: DataType.INTEGER,
        autoIncrement: true,
        primaryKey: true
    })
    declare id: number;

    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    declare username: string;

    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    declare lastname: string;

    @Column({
        type: DataType.STRING,
        allowNull: false,
        unique: true
    })
    declare phone: string;

    @Column({
        type: DataType.STRING,
        allowNull: false
    })

    declare password: string;

    @HasMany(() => Todo)
    declare todos : Todo[]
}
