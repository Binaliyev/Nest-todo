import {BelongsTo, Column, DataType, ForeignKey, Model, Table } from "sequelize-typescript";
import { User } from "src/users/model/Users.model";

interface todoAttr {
    title: string,
    description: string,
    userId: number
}

@Table({
    tableName: "todos",
    timestamps: true
})
export class Todo extends Model<Todo, todoAttr> {
    @Column({
        type: DataType.INTEGER,
        autoIncrement: true,
        primaryKey: true
    })

    declare id: number

    @Column({
        type: DataType.STRING,
        allowNull: false
    })

    declare title: string

    @Column({
        type: DataType.STRING,
        allowNull: false
    })

    declare description: string

    @ForeignKey(() => User)

    @Column({
        type: DataType.INTEGER,
        allowNull: false
    })

    declare userId: number

    @BelongsTo(() => User)

    declare user: User

}
