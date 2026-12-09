import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class PendenciarAssociadoDto {
  @ApiProperty({
    description: 'Motivo da pendência apontada pelo colaborador',
    example: 'Comprovante de endereço ilegível. Envie um arquivo nítido.',
    maxLength: 500,
  })
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString()
  @IsNotEmpty({ message: 'Informe o motivo da pendência' })
  @MaxLength(500)
  motivo: string;
}
