import { ApiProperty } from "@nestjs/swagger"

export class CreateUserDto {

    @ApiProperty({example : "Binali"})
    username : string

    @ApiProperty({example : "Binaliyev"})
    lastname : string

    @ApiProperty({example : "+998932862926"})
    phone : string

    @ApiProperty({example : "binali123"})
    password : string

}
