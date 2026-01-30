import { ApiProperty } from "@nestjs/swagger"

export class CreateTodoDto {

    @ApiProperty({example : "Maktab"})
    title : string

    @ApiProperty({example : "Maktabda uhlash"})
    description : string

    @ApiProperty({example : 1})
    userId : number
}

